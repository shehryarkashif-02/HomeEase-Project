// frontend/src/pages/public/Services.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiCheckCircle,
  FiShield,
  FiClock,
  FiRefreshCw,
  FiCreditCard,
  FiMapPin,
  FiArrowRight,
  FiUsers
} from "react-icons/fi";
import ServiceCard from "../../components/ServiceCard";
import Footer from "../../components/common/Footer";
import servicesHeroImg from "../../assets/images/services_hero.jpg";
import heroBgImg from "../../assets/images/hero-bg.jpg";
import "../../styles/services.css";

import maidImg from "../../assets/images/service-maid.jpg";
import deepCleanImg from "../../assets/images/service-deep-clean.jpg";
import cookImg from "../../assets/images/service-chef.jpg";
import mealPrepImg from "../../assets/images/service-meal-prep.jpg";
import driverImg from "../../assets/images/service-driver.jpg";
import chauffeurImg from "../../assets/images/service-chauffeur.jpg";
import guardImg from "../../assets/images/service-guard.jpg";
import nightWatchImg from "../../assets/images/service-night-watch.jpg";

function Services() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All");

  const services = [
    {
      title: "House Maid",
      slug: "maid",
      rate: "From Rs. 1,500/hr",
      description: "Daily sweeping, mopping, dusting, and tidy room upkeep by vetted housekeepers.",
      image: maidImg,
      category: "Cleaning",
    },
    {
      title: "Deep Home Cleaning",
      slug: "maid",
      rate: "From Rs. 2,200/hr",
      description: "Thorough kitchen, bathroom, upholstery, and seasonal sanitization for spotless homes.",
      image: deepCleanImg,
      category: "Cleaning",
    },
    {
      title: "Home Chef",
      slug: "cook",
      rate: "From Rs. 2,500/hr",
      description: "Experienced home cooks preparing fresh Pakistani and continental family meals daily.",
      image: cookImg,
      category: "Cooking",
    },
    {
      title: "Meal Prep & Diet Cook",
      slug: "cook",
      rate: "From Rs. 2,800/hr",
      description: "Hygienic weekly meal planning tailored to diabetic, fitness, or family nutrition goals.",
      image: mealPrepImg,
      category: "Cooking",
    },
    {
      title: "Family Driver",
      slug: "driver",
      rate: "From Rs. 1,800/hr",
      description: "Licensed, courteous drivers for school runs, office commutes, and family errands.",
      image: driverImg,
      category: "Drivers",
    },
    {
      title: "Executive Chauffeur",
      slug: "driver",
      rate: "From Rs. 2,200/hr",
      description: "Well-groomed, punctual chauffeurs for corporate schedules, airport transfers, and travel.",
      image: chauffeurImg,
      category: "Drivers",
    },
    {
      title: "Security Guard",
      slug: "security-guard",
      rate: "From Rs. 2,000/hr",
      description: "Disciplined, trained guards providing vigilant day and night residential protection.",
      image: guardImg,
      category: "Security",
    },
    {
      title: "24/7 Gate & Night Watch",
      slug: "security-guard",
      rate: "From Rs. 2,400/hr",
      description: "Rotational access-control specialists with digital attendance and visitor logging.",
      image: nightWatchImg,
      category: "Security",
    },
  ];

  const hiringPlans = [
    {
      name: "Part-Time / Hourly",
      tagline: "Ideal for targeted daily tasks and flexible visits",
      price: "Rs. 1,500+",
      unit: "/ visit",
      featured: false,
      features: [
        "Flexible 2 to 6 hour daily slots",
        "CNIC & document verified staff",
        "Instant online booking confirmation",
        "Pay per visit with digital receipts",
      ],
    },
    {
      name: "Full-Time Monthly",
      tagline: "Most popular choice for busy households & families",
      price: "Rs. 28,000+",
      unit: "/ month",
      featured: true,
      features: [
        "Dedicated 8 to 10 hour daily shifts",
        "Full CNIC & background verification",
        "Digital attendance & leave tracking",
        "Free staff replacement guarantee",
      ],
    },
    {
      name: "Live-In Staff",
      tagline: "Round-the-clock household support and peace of mind",
      price: "Rs. 40,000+",
      unit: "/ month",
      featured: false,
      features: [
        "Full residential stay-in assistance",
        "Police & reference-checked profiles",
        "Dedicated account support manager",
        "Priority replacement within 48 hours",
      ],
    },
  ];

  const guarantees = [
    {
      icon: FiShield,
      title: "CNIC & Document Vetted",
      desc: "Every helper undergoes identity verification and reference checks prior to onboarding.",
    },
    {
      icon: FiClock,
      title: "Digital Shift Tracking",
      desc: "Monitor check-ins, attendance logs, and leave requests directly from your dashboard.",
    },
    {
      icon: FiRefreshCw,
      title: "Free Replacement Guarantee",
      desc: "Not satisfied with your match? Request a prompt replacement at no extra cost.",
    },
    {
      icon: FiCreditCard,
      title: "Transparent Pricing",
      desc: "Clear upfront rates with secure digital payments and zero hidden agency fees.",
    },
  ];

  const serviceAreas = [
    "F-6 & F-7 Islamabad",
    "F-8, F-10 & F-11",
    "E-7 & E-11",
    "G-9, G-10 & G-11",
    "DHA Phases 1 – 5",
    "Bahria Town Rawalpindi",
    "Chaklala Scheme III",
    "Gulberg Greens",
  ];

  const filteredServices =
    activeCategory === "All"
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <div className="services-page-wrapper">
      {/* Full-Bleed Hero Banner */}
      <section className="services-hero-banner">
        <img src={servicesHeroImg} alt="Home Services" className="services-hero-img" />
        <div className="services-hero-overlay" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="services-hero-content"
        >
          <h1>Explore Our Home Services</h1>
          <p>
            Discover background-checked household professionals ready to support every aspect of your daily life across Islamabad &amp; Rawalpindi.
          </p>
        </motion.div>
      </section>

      {/* Main Services Catalog Section */}
      <section className="services-main-section">
        <div className="container">
          <div className="section-header-center">
            <span className="section-eyebrow">COMPLETE SERVICE CATALOG</span>
            <h2 className="section-heading-lg">Tailored Solutions for Every Home</h2>
            <p className="section-subtext">
              Filter by category to explore specialized housekeeping, culinary, chauffeur, and security services.
            </p>
          </div>

          <div className="category-tabs">
            {["All", "Cleaning", "Cooking", "Drivers", "Security"].map((cat) => (
              <button
                key={cat}
                type="button"
                className={`tab-btn ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="services-card-grid">
            {filteredServices.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <ServiceCard
                  title={service.title}
                  slug={service.slug}
                  rate={service.rate}
                  description={service.description}
                  image={service.image}
                  badge={service.category}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Flexible Hiring Plans Section */}
      <section className="plans-section">
        <div className="public-section-inner">
          <div className="section-header-center">
            <span className="section-eyebrow">FLEXIBLE ARRANGEMENTS</span>
            <h2 className="section-heading-lg">Choose a Plan That Fits Your Routine</h2>
            <p className="section-subtext">
              Whether you need occasional hourly help or a dedicated full-time team member, HomeEase adapts to your schedule.
            </p>
          </div>

          <div className="plans-grid">
            {hiringPlans.map((plan, idx) => (
              <motion.div
                key={plan.name}
                className={`plan-card ${plan.featured ? "featured" : ""}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
              >
                {plan.featured && <span className="plan-popular-badge">Most Popular</span>}
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-tagline">{plan.tagline}</p>

                <div className="plan-price-row">
                  <strong className="plan-price">{plan.price}</strong>
                  <span className="plan-unit">{plan.unit}</span>
                </div>

                <ul className="plan-feature-list">
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <FiCheckCircle className="plan-check-icon" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={plan.featured ? "hero-cta-primary plan-btn" : "section-outline-btn plan-btn"}
                  onClick={() => navigate("/signup")}
                >
                  <span>Get Started</span>
                  <FiArrowRight />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included in Every Booking */}
      <section className="why-choose-section">
        <div className="public-section-inner">
          <div className="section-header-center">
            <span className="section-eyebrow">BUILT-IN PROTECTION</span>
            <h2 className="section-heading-lg">Included With Every Booking</h2>
            <p className="section-subtext">
              Every service booked through HomeEase comes backed by our strict verification and management standards.
            </p>
          </div>

          <div className="why-features-grid">
            {guarantees.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  className="why-feature-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                >
                  <div className="why-feature-icon">
                    <Icon />
                  </div>
                  <h3 className="why-feature-title">{item.title}</h3>
                  <p className="why-feature-desc">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Coverage & CTA Banner */}
      <section
        className="how-it-works-section"
        style={{ backgroundImage: `url(${heroBgImg})` }}
      >
        <div className="how-it-works-overlay" />
        <div className="public-section-inner relative-z">
          <div className="coverage-grid">
            <div className="coverage-info">
              <span className="section-eyebrow gold">ACTIVE COVERAGE</span>
              <h2 className="section-heading-lg light">
                Serving Families Across Islamabad &amp; Rawalpindi
              </h2>
              <p className="section-subtext light" style={{ margin: "0 0 28px 0" }}>
                Our verified domestic professionals are active in major residential sectors and societies, ready for fast placement.
              </p>

              <div className="coverage-actions">
                <button
                  type="button"
                  className="hero-cta-primary"
                  onClick={() => navigate("/providers")}
                >
                  <FiUsers />
                  <span>Browse Available Providers</span>
                  <FiArrowRight />
                </button>
              </div>
            </div>

            <div className="coverage-areas-box">
              <h3 className="coverage-areas-title">Key Neighborhoods Covered</h3>
              <div className="coverage-chips">
                {serviceAreas.map((area) => (
                  <div key={area} className="coverage-chip">
                    <FiMapPin className="coverage-pin" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Services;
