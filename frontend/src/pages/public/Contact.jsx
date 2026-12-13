// frontend/src/pages/public/Contact.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Footer from '../../components/common/Footer';
import background from '../../assets/images/background.jpeg';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 4000);
  };

  return (
    <div style={styles.wrapper}>
      {/* Aesthetic Hero Banner */}
      <section style={styles.heroBanner}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', color: 'white' }}
        >
          <span style={styles.heroPill}>24/7 Customer Support</span>
          <h1 style={styles.heroTitle}>Get in Touch with HomeEase</h1>
          <p style={styles.heroDesc}>Have questions or need assistance? Our support team is here for you.</p>
        </motion.div>
      </section>

      {/* Main Form & Contact Info Section */}
      <section style={{ ...styles.mainSection, backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.85)), url(${background})` }}>
        <div style={styles.container}>
          {/* Left: Contact Form */}
          <motion.div
            style={styles.formBox}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 style={styles.boxTitle}>Send Us a Message</h2>
            <p style={styles.boxSub}>Fill out the form below and we will get back to you within 2 hours.</p>

            {submitted && (
              <div style={styles.successAlert}>
                🎉 Thank you! Your message has been sent successfully.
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

              <button type="submit" className="he-btn he-btn-primary" style={styles.submitBtn}>
                Send Message ➔
              </button>
            </form>
          </motion.div>

          {/* Right: Contact Details & Office Hours */}
          <motion.div
            style={styles.infoBox}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <h2 style={styles.boxTitle}>Contact Information</h2>
            <p style={styles.boxSub}>Reach out directly via phone or email for urgent support.</p>

            <div style={styles.infoList}>
              <div style={styles.infoItem}>
                <span style={styles.infoIcon}>📞</span>
                <div>
                  <h4>Phone Support</h4>
                  <p>0301-5294310 / 0301-6456265</p>
                </div>
              </div>

              <div style={styles.infoItem}>
                <span style={styles.infoIcon}>📧</span>
                <div>
                  <h4>Email Support</h4>
                  <p>support@homeease.pk</p>
                </div>
              </div>

              <div style={styles.infoItem}>
                <span style={styles.infoIcon}>📍</span>
                <div>
                  <h4>Service Cities</h4>
                  <p>Islamabad & Rawalpindi, Pakistan</p>
                </div>
              </div>

              <div style={styles.infoItem}>
                <span style={styles.infoIcon}>⏰</span>
                <div>
                  <h4>Working Hours</h4>
                  <p>Mon - Sat: 9:00 AM - 10:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column'
  },
  heroBanner: {
    padding: '60px 20px',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
  },
  heroPill: {
    display: 'inline-block',
    background: 'rgba(40, 207, 193, 0.2)',
    border: '1px solid rgba(40, 207, 193, 0.4)',
    color: '#28cfc1',
    fontSize: '13px',
    fontWeight: '700',
    padding: '4px 14px',
    borderRadius: '20px',
    marginBottom: '12px'
  },
  heroTitle: {
    fontSize: '38px',
    fontWeight: '800',
    marginBottom: '10px'
  },
  heroDesc: {
    fontSize: '16px',
    color: '#cbd5e1'
  },
  mainSection: {
    padding: '80px 24px',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    flex: 1
  },
  container: {
    maxWidth: '1140px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
    gap: '36px'
  },
  formBox: {
    backgroundColor: '#ffffff',
    padding: '40px',
    borderRadius: '24px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)'
  },
  infoBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: '40px',
    borderRadius: '24px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
    backdropFilter: 'blur(10px)'
  },
  boxTitle: {
    fontSize: '24px',
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: '6px'
  },
  boxSub: {
    fontSize: '14px',
    color: '#64748b',
    marginBottom: '28px'
  },
  successAlert: {
    backgroundColor: '#e0f2f1',
    color: '#00796b',
    padding: '12px 16px',
    borderRadius: '12px',
    marginBottom: '20px',
    fontSize: '14px',
    fontWeight: '600'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px'
  },
  inputRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px'
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  label: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#334155'
  },
  input: {
    width: '100%',
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    fontSize: '14px',
    outline: 'none'
  },
  textarea: {
    width: '100%',
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    fontSize: '14px',
    outline: 'none'
  },
  submitBtn: {
    marginTop: '10px',
    width: '100%'
  },
  infoList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  infoItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '16px'
  },
  infoIcon: {
    fontSize: '24px',
    background: '#e0f2f1',
    padding: '10px',
    borderRadius: '14px'
  }
};
