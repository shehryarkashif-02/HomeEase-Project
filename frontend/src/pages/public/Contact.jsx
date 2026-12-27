// frontend/src/pages/public/Contact.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiPhoneCall, FiMail, FiMapPin, FiClock, FiSend, FiCheckCircle } from "react-icons/fi";
import Footer from "../../components/common/Footer";
import heroBgImg from "../../assets/images/hero-bg.jpg";
import ctaBgImg from "../../assets/images/hero.jpeg";
import "../../styles/services.css";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 4000);
  };

  const contactDetails = [
    { icon: FiPhoneCall, title: "Phone Support", value: "0301-5294310 / 0301-6456265" },
    { icon: FiMail, title: "Email Support", value: "support@homeease.pk" },
    { icon: FiMapPin, title: "Service Cities", value: "Islamabad & Rawalpindi, Pakistan" },
    { icon: FiClock, title: "Working Hours", value: "Mon – Sat: 9:00 AM – 10:00 PM" },
  ];

  return (
    <div className="services-page-wrapper">
      {/* Full-Bleed Photo Hero Banner */}
      <section className="services-hero-banner" style={{ minHeight: "300px" }}>
        <img src={ctaBgImg} alt="Contact HomeEase" className="services-hero-img" />
        <div className="services-hero-overlay" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="services-hero-content"
        >
          <h1>Get in Touch with HomeEase</h1>
          <p>
            Have questions or need personalized assistance? Our dedicated support team is ready to help.
          </p>
        </motion.div>
      </section>

      {/* Main Form & Contact Info Section with Architectural Background */}
      <section
        style={{
          ...styles.mainSection,
          backgroundImage: `linear-gradient(135deg, rgba(12, 16, 23, 0.86) 0%, rgba(17, 24, 39, 0.84) 100%), url(${heroBgImg})`,
        }}
      >
        <div style={styles.container}>
          {/* Left: Contact Form */}
          <motion.div
            style={styles.formBox}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 style={styles.boxTitle}>Send Us a Message</h2>
            <p style={styles.boxSub}>
              Fill out the form below and our team will respond within 2 business hours.
            </p>

            {submitted && (
              <div style={styles.successAlert}>
                <FiCheckCircle />
                <span>Thank you! Your message has been sent successfully.</span>
              </div>
            )}

            <form style={styles.form} onSubmit={handleSubmit}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g. Ahmed Khan"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={styles.input}
                />
              </div>

              <div style={styles.inputRow}>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={styles.input}
                  />
                </div>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    placeholder="0300-1234567"
                    value={formData.phone}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Your Message</label>
                <textarea
                  name="message"
                  placeholder="How can we help you today?"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  style={styles.textarea}
                />
              </div>

              <button type="submit" className="hero-cta-primary" style={styles.submitBtn}>
                <span>Send Message</span>
                <FiSend />
              </button>
            </form>
          </motion.div>

          {/* Right: Contact Details */}
          <motion.div
            style={styles.infoBox}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            <h2 style={styles.boxTitleLight}>Contact Information</h2>
            <p style={styles.boxSubLight}>
              Reach out directly via phone or email for booking inquiries and priority support.
            </p>

            <div style={styles.infoList}>
              {contactDetails.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} style={styles.infoItem}>
                    <div style={styles.infoIconBox}>
                      <Icon />
                    </div>
                    <div>
                      <h4 style={styles.infoItemTitle}>{item.title}</h4>
                      <p style={styles.infoItemVal}>{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

const styles = {
  mainSection: {
    padding: "80px 24px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    flex: 1,
  },
  container: {
    maxWidth: "1140px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
    gap: "32px",
    alignItems: "stretch",
  },
  formBox: {
    backgroundColor: "#ffffff",
    padding: "40px",
    borderRadius: "24px",
    boxShadow: "0 24px 48px rgba(0, 0, 0, 0.28)",
  },
  infoBox: {
    backgroundColor: "rgba(17, 24, 39, 0.88)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    padding: "40px",
    borderRadius: "24px",
    boxShadow: "0 24px 48px rgba(0, 0, 0, 0.35)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  boxTitle: {
    fontSize: "24px",
    fontWeight: "800",
    color: "#0f172a",
    margin: "0 0 8px 0",
  },
  boxSub: {
    fontSize: "14px",
    color: "#64748b",
    margin: "0 0 28px 0",
  },
  boxTitleLight: {
    fontSize: "24px",
    fontWeight: "800",
    color: "#ffffff",
    margin: "0 0 8px 0",
  },
  boxSubLight: {
    fontSize: "14px",
    color: "#cbd5e1",
    margin: "0 0 32px 0",
    lineHeight: "1.6",
  },
  successAlert: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    backgroundColor: "#e0f2f1",
    color: "#00796b",
    padding: "12px 16px",
    borderRadius: "12px",
    marginBottom: "20px",
    fontSize: "14px",
    fontWeight: "600",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  inputRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    fontSize: "13px",
    fontWeight: "700",
    color: "#334155",
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "12px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
    outline: "none",
    color: "#0f172a",
    backgroundColor: "#f8fafc",
  },
  textarea: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "12px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
    outline: "none",
    color: "#0f172a",
    backgroundColor: "#f8fafc",
    resize: "vertical",
  },
  submitBtn: {
    marginTop: "6px",
    width: "100%",
    justifyContent: "center",
  },
  infoList: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  infoItem: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  infoIconBox: {
    width: "48px",
    height: "48px",
    borderRadius: "14px",
    background: "rgba(40, 207, 193, 0.16)",
    border: "1px solid rgba(40, 207, 193, 0.38)",
    color: "#5eead4",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    flexShrink: 0,
  },
  infoItemTitle: {
    fontSize: "14px",
    fontWeight: "700",
    color: "#ffffff",
    margin: "0 0 3px 0",
  },
  infoItemVal: {
    fontSize: "14px",
    color: "#cbd5e1",
    margin: 0,
  },
};
