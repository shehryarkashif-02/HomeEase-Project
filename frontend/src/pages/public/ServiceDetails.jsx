// frontend/src/pages/public/ServiceDetails.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiCheckCircle,
  FiArrowLeft,
  FiArrowRight,
  FiShield,
  FiClock,
  FiStar,
  FiMapPin,
  FiBriefcase,
  FiTag,
  FiPlusCircle,
  FiHelpCircle,
} from "react-icons/fi";
import { initialProviders } from "../../data/mockData";
import ServiceCard from "../../components/ServiceCard";
import Footer from "../../components/common/Footer";
import heroBgImg from "../../assets/images/hero-bg.jpg";
import "../../styles/services.css";

import maidImg from "../../assets/images/service-maid.jpg";
import cookImg from "../../assets/images/service-chef.jpg";
import driverImg from "../../assets/images/service-driver.jpg";
import guardImg from "../../assets/images/service-guard.jpg";

const serviceCatalog = {
  maid: {
    key: "maid",
    title: "House Cleaning & Maid",
    category: "Housekeeping",
    description:
      "Thorough daily household cleaning, laundry, dishwashing, and home organization handled by CNIC-verified professionals.",
    image: maidImg,
    price: "Rs. 1,500 / hr",
    monthlyPrice: "Rs. 25,000 / mo",
    highlights: [
      "Full-room dusting, mopping, and sanitization",
      "Laundry, ironing, and wardrobe upkeep",
      "Flexible part-time, full-time, or live-in schedules",
      "100% CNIC & background-verified staff",
    ],
    addons: [
      { title: "Deep Kitchen Degreasing", price: "+ Rs. 1,200", desc: "Cabinets, exhaust hood, stove, and sink sanitization." },
      { title: "Sofa & Carpet Vacuuming", price: "+ Rs. 1,000", desc: "Thorough upholstery dust extraction and fabric refresh." },
      { title: "Wardrobe & Linen Press", price: "+ Rs. 800", desc: "Steam ironing, folding, and seasonal closet organizing." },
    ],
    faqs: [
      { q: "Do I need to provide cleaning supplies?", a: "Basic household supplies are usually provided by the family, or you can request a maid equipped with eco-friendly supplies." },
      { q: "Can I book a female maid for morning-only shifts?", a: "Yes! Choose flexible 3-hour, 6-hour, or full-day morning/evening schedules." },
      { q: "What if my assigned maid is on leave?", a: "HomeEase arranges a verified backup helper upon request so your routine stays uninterrupted." },
    ],
  },
  cook: {
    key: "cook",
    title: "Home Chef & Cooking",
    category: "Culinary",
    description:
      "Experienced home chefs preparing hygienic Pakistani, continental, and custom nutrition-focused meals right in your kitchen.",
    image: cookImg,
    price: "Rs. 2,500 / hr",
    monthlyPrice: "Rs. 40,000 / mo",
    highlights: [
      "Traditional Pakistani, BBQ, and continental menus",
      "Strict kitchen hygiene and cleanliness standards",
      "Custom diet-friendly and family meal planning",
      "Monthly or on-demand booking options",
    ],
    addons: [
      { title: "Weekly Meal Prep Containers", price: "+ Rs. 1,500", desc: "Portioned healthy lunches and dinners prepped for 5 days." },
      { title: "Family Dinner Party Menu", price: "+ Rs. 3,500", desc: "Multi-course hosting prep for 10 to 25 guests at home." },
      { title: "Diabetic & Low-Carb Plan", price: "+ Rs. 1,000", desc: "Tailored low-oil, balanced nutrition cooking for seniors." },
    ],
    faqs: [
      { q: "Can the chef cook both Desi and Continental food?", a: "Yes, you can select chefs experienced in traditional Pakistani, Chinese, BBQ, and continental cuisines." },
      { q: "Does the chef clean the kitchen after cooking?", a: "Yes, countertop wipe-down and cooking utensil organization are included in every shift." },
      { q: "Can I schedule a trial session before monthly hiring?", a: "Absolutely—book an hourly session first and upgrade to a monthly plan anytime." },
    ],
  },
  driver: {
    key: "driver",
    title: "Personal & Family Driver",
    category: "Chauffeur",
    description:
      "Licensed, courteous personal and family drivers for school runs, office commutes, errands, and intercity travel.",
    image: driverImg,
    price: "Rs. 1,800 / hr",
    monthlyPrice: "Rs. 35,000 / mo",
    highlights: [
      "Valid driving license & clean safety record",
      "Familiar with Islamabad & Rawalpindi routes",
      "Punctual, respectful, and well-groomed staff",
      "Available for daily shifts or full-time duty",
    ],
    addons: [
      { title: "Airport Pickup & Drop-Off", price: "+ Rs. 1,500", desc: "Flight-tracked, punctual Islamabad Airport transfers." },
      { title: "Intercity Highway Travel", price: "+ Rs. 2,500", desc: "Experienced motorway drivers for Lahore, Murree, or Peshawar." },
      { title: "Daily School Run Schedule", price: "+ Rs. 1,000", desc: "Dedicated morning drop-off and afternoon pickup routine." },
    ],
    faqs: [
      { q: "Are drivers experienced with automatic and luxury cars?", a: "Yes, our drivers are screened for both manual and automatic sedans, SUVs, and hybrid vehicles." },
      { q: "Are driving licenses verified?", a: "Every driver's CNIC and valid LTV/motorcar driving license are verified before onboarding." },
      { q: "Can I book a driver for a single day or weekend?", a: "Yes, both on-demand daily bookings and full-time monthly contracts are available." },
    ],
  },
  "security-guard": {
    key: "security-guard",
    title: "24/7 Security Guard",
    category: "Protection",
    description:
      "Disciplined, trained residential and office security personnel ensuring complete peace of mind day and night.",
    image: guardImg,
    price: "Rs. 2,000 / hr",
    monthlyPrice: "Rs. 38,000 / mo",
    highlights: [
      "Trained in access control & visitor verification",
      "Digital attendance & shift handoff tracking",
      "Day, night, or 24/7 rotational coverage",
      "Police & CNIC background cleared",
    ],
    addons: [
      { title: "Night-Shift CCTV Monitoring", price: "+ Rs. 1,500", desc: "Dedicated overnight perimeter watch and camera oversight." },
      { title: "Event & Gathering Gate Security", price: "+ Rs. 3,000", desc: "Uniformed access management for private home events." },
      { title: "Digital Visitor Logbook", price: "Included", desc: "Structured entry and delivery tracking for your residence." },
    ],
    faqs: [
      { q: "Are security guards ex-servicemen or trained personnel?", a: "Many of our guards are retired armed forces veterans or formally trained residential security specialists." },
      { q: "Can I hire two guards for 24/7 rotational duty?", a: "Yes, we offer 12-hour day/night shift pairs with seamless handovers." },
      { q: "How is guard attendance verified?", a: "Guards check in digitally through HomeEase so you can view shift logs anytime." },
    ],
  },
};

export default function ServiceDetails() {
  const { serviceName } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const rawKey = (serviceName || "").toLowerCase().trim();
    const closest = Object.keys(serviceCatalog).find(
      (k) => rawKey.includes(k) || k.includes(rawKey)
    );
    setService(serviceCatalog[closest] || serviceCatalog.maid);
  }, [serviceName]);

  if (!service) return null;

  const role = localStorage.getItem("role");

  const matchedProviders = initialProviders.filter(
    (p) => p.serviceSlug === service.key
  );

  const relatedServices = Object.values(serviceCatalog).filter(
    (s) => s.key !== service.key
  );

  return (
    <div className="services-page-wrapper">
      {/* Banner Header */}
      <section className="services-hero-banner" style={{ minHeight: "260px" }}>
        <img src={service.image} alt={service.title} className="services-hero-img" />
        <div className="services-hero-overlay" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="services-hero-content"
        >
          <h1>{service.title}</h1>
          <p>{service.description}</p>
        </motion.div>
      </section>

      {/* Main Details Card */}
      <section className="services-main-section" style={{ paddingBottom: "56px" }}>
        <div className="container" style={{ maxWidth: "1140px" }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={styles.detailCard}
          >
            <div style={styles.imageCol}>
              <img src={service.image} alt={service.title} style={styles.detailImg} />
            </div>

            <div style={styles.infoCol}>
              <span className="section-eyebrow" style={{ marginBottom: "8px" }}>
                {service.category}
              </span>
              <h2 style={styles.detailTitle}>{service.title}</h2>
              <p style={styles.detailDesc}>{service.description}</p>

              <div style={styles.priceBox}>
                <div>
                  <span style={styles.priceLabel}>Hourly Rate</span>
                  <strong style={styles.priceValue}>{service.price}</strong>
                </div>
                <div style={styles.priceDivider} />
                <div>
                  <span style={styles.priceLabel}>Monthly Plan</span>
                  <strong style={styles.priceValue}>{service.monthlyPrice}</strong>
                </div>
                <div style={styles.metaBadges}>
                  <span style={styles.metaChip}>
                    <FiShield /> CNIC Verified
                  </span>
                  <span style={styles.metaChip}>
                    <FiClock /> Instant Booking
                  </span>
                </div>
              </div>

              <div style={styles.highlightsList}>
                {service.highlights.map((item) => (
                  <div key={item} style={styles.highlightItem}>
                    <FiCheckCircle style={{ color: "#00796b", flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div style={styles.actionsRow}>
                {role === "employer" ? (
                  <button
                    type="button"
                    className="hero-cta-primary"
                    onClick={() => navigate("/employer/hire")}
                  >
                    <span>Hire Provider Now</span>
                    <FiArrowRight />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="hero-cta-primary"
                    onClick={() => navigate("/login")}
                  >
                    <span>Login to Book</span>
                    <FiArrowRight />
                  </button>
                )}

                <button
                  type="button"
                  className="section-outline-btn"
                  onClick={() => navigate("/services")}
                >
                  <FiArrowLeft />
                  <span>All Services</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Top Available Providers for This Service */}
      {matchedProviders.length > 0 && (
        <section className="sd-section-white">
          <div className="public-section-inner" style={{ maxWidth: "1140px" }}>
            <div className="sd-section-top">
              <div>
                <span className="section-eyebrow">AVAILABLE SPECIALISTS</span>
                <h2 className="sd-heading">Top Verified {service.title} Providers</h2>
              </div>
              <button
                type="button"
                className="section-outline-btn"
                onClick={() => navigate("/providers")}
              >
                <span>View All Providers</span>
                <FiArrowRight />
              </button>
            </div>

            <div className="sd-providers-grid">
              {matchedProviders.map((provider) => (
                <motion.div
                  key={provider.id}
                  className="he-card-hover sd-provider-card"
                  whileHover={{ y: -4 }}
                >
                  <div className="sd-provider-head">
                    <img src={provider.avatar} alt={provider.name} className="sd-provider-avatar" />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <h3 className="sd-provider-name">{provider.name}</h3>
                        <FiCheckCircle style={{ color: "#00796b", fontSize: "15px" }} />
                      </div>
                      <span className="he-badge he-badge-success" style={{ marginTop: "4px" }}>
                        {provider.status}
                      </span>
                    </div>
                    <div className="sd-rating-box">
                      <FiStar style={{ color: "#f59e0b", fill: "#f59e0b" }} />
                      <strong>{provider.rating}</strong>
                    </div>
                  </div>

                  <p className="sd-provider-bio">{provider.bio}</p>

                  <div className="sd-provider-meta">
                    <span><FiBriefcase /> {provider.experience}</span>
                    <span><FiMapPin /> {provider.locality}, {provider.city}</span>
                  </div>

                  <div className="sd-provider-footer">
                    <strong>Rs. {provider.hourlyRate.toLocaleString()} / hr</strong>
                    <button
                      type="button"
                      className="he-service-card-btn"
                      onClick={() => navigate(role === "employer" ? "/employer/hire" : "/login")}
                    >
                      <span>Book Now</span>
                      <FiArrowRight />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional Add-Ons & Extras */}
      <section className="sd-section-muted">
        <div className="public-section-inner" style={{ maxWidth: "1140px" }}>
          <div className="section-header-center" style={{ marginBottom: "38px" }}>
            <span className="section-eyebrow">CUSTOMIZE YOUR BOOKING</span>
            <h2 className="section-heading-lg">Popular Add-On Services</h2>
            <p className="section-subtext">
              Enhance your {service.title.toLowerCase()} booking with these convenient optional extras.
            </p>
          </div>

          <div className="sd-addons-grid">
            {service.addons.map((addon) => (
              <div key={addon.title} className="sd-addon-card">
                <div className="sd-addon-top">
                  <div className="sd-addon-icon">
                    <FiPlusCircle />
                  </div>
                  <span className="sd-addon-price">{addon.price}</span>
                </div>
                <h3 className="sd-addon-title">{addon.title}</h3>
                <p className="sd-addon-desc">{addon.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Promotional Bundle Banner */}
      <section
        className="sd-promo-section"
        style={{ backgroundImage: `url(${heroBgImg})` }}
      >
        <div className="how-it-works-overlay" />
        <div className="public-section-inner relative-z" style={{ maxWidth: "1140px" }}>
          <div className="sd-promo-box">
            <div className="sd-promo-left">
              <span className="sd-promo-tag">
                <FiTag /> SPECIAL HOUSEHOLD OFFER
              </span>
              <h2 className="sd-promo-title">Bundle 2 Services &amp; Save 15% Monthly</h2>
              <p className="sd-promo-desc">
                Combine {service.title} with a Home Chef, Family Driver, or Security Guard on a monthly plan and enjoy 15% off plus free priority staff replacement.
              </p>
            </div>
            <div className="sd-promo-right">
              <button
                type="button"
                className="hero-cta-primary"
                onClick={() => navigate("/signup")}
              >
                <span>Claim Bundle Offer</span>
                <FiArrowRight />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Service FAQs */}
      <section className="sd-section-white">
        <div className="public-section-inner" style={{ maxWidth: "1140px" }}>
          <div className="section-header-center" style={{ marginBottom: "38px" }}>
            <span className="section-eyebrow">GOOD TO KNOW</span>
            <h2 className="section-heading-lg">Common Questions About {service.title}</h2>
          </div>

          <div className="sd-faq-grid">
            {service.faqs.map((item) => (
              <div key={item.q} className="sd-faq-card">
                <div className="sd-faq-q">
                  <FiHelpCircle className="sd-faq-icon" />
                  <h4>{item.q}</h4>
                </div>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Other Related Services */}
      <section className="sd-section-muted">
        <div className="public-section-inner" style={{ maxWidth: "1140px" }}>
          <div className="sd-section-top">
            <div>
              <span className="section-eyebrow">YOU MAY ALSO NEED</span>
              <h2 className="sd-heading">Explore Other HomeEase Services</h2>
            </div>
            <button
              type="button"
              className="section-outline-btn"
              onClick={() => navigate("/services")}
            >
              <span>All Services</span>
              <FiArrowRight />
            </button>
          </div>

          <div className="sd-related-grid">
            {relatedServices.map((rel) => (
              <ServiceCard
                key={rel.key}
                title={rel.title}
                slug={rel.key}
                rate={`From ${rel.price}`}
                badge={rel.category}
                description={rel.description}
                image={rel.image}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

const styles = {
  detailCard: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "36px",
    backgroundColor: "#ffffff",
    padding: "36px",
    borderRadius: "24px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 20px 44px rgba(15, 23, 42, 0.08)",
    alignItems: "center",
  },
  imageCol: {
    width: "100%",
    height: "100%",
    minHeight: "360px",
    borderRadius: "18px",
    overflow: "hidden",
  },
  detailImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center top",
    display: "block",
  },
  infoCol: {
    display: "flex",
    flexDirection: "column",
  },
  detailTitle: {
    fontSize: "30px",
    fontWeight: "800",
    color: "#0f172a",
    margin: "0 0 12px 0",
    letterSpacing: "-0.5px",
  },
  detailDesc: {
    fontSize: "15px",
    color: "#475569",
    lineHeight: "1.7",
    margin: "0 0 22px 0",
  },
  priceBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "14px",
    padding: "16px 20px",
    backgroundColor: "#f8fafc",
    borderRadius: "16px",
    border: "1px solid #e2e8f0",
    marginBottom: "22px",
  },
  priceDivider: {
    width: "1px",
    height: "36px",
    backgroundColor: "#cbd5e1",
  },
  priceLabel: {
    display: "block",
    fontSize: "11.5px",
    color: "#64748b",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.4px",
  },
  priceValue: {
    fontSize: "20px",
    fontWeight: "800",
    color: "#00796b",
  },
  metaBadges: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
  },
  metaChip: {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    padding: "6px 12px",
    borderRadius: "9999px",
    backgroundColor: "#ffffff",
    border: "1px solid #cbd5e1",
    fontSize: "12px",
    fontWeight: "600",
    color: "#0f172a",
  },
  highlightsList: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "28px",
  },
  highlightItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "14px",
    color: "#334155",
  },
  actionsRow: {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
    alignItems: "center",
  },
};
