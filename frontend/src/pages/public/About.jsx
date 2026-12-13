// frontend/src/pages/public/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import Footer from '../../components/common/Footer';
import aboutHeroImg from '../../assets/images/about_hero.jpg';

export default function About() {
  const cards = [
    {
      icon: "🎯",
      title: "Our Mission",
      description: "To connect Pakistani households with trusted, verified, and background-checked service staff effortlessly."
    },
    {
      icon: "🌟",
      title: "Our Vision",
      description: "To set the benchmark for domestic staff employment through digital verification, fair wages, and total reliability."
    },
    {
      icon: "🤝",
      title: "What We Guarantee",
      description: "CNIC verification, transparent pricing, instant booking confirmation, and real-time attendance management."
    }
  ];

  const metrics = [
    { label: "Satisfied Homes", value: "5,000+" },
    { label: "Verified Helpers", value: "1,200+" },
    { label: "Cities Active", value: "Islamabad & Rawalpindi" },
    { label: "Customer Rating", value: "4.9 / 5.0" },
  ];

  return (
    <div style={styles.wrapper}>
      {/* Aesthetic Picture Hero */}
      <section style={styles.heroBanner}>
        <img src={aboutHeroImg} alt="About HomeEase" style={styles.heroImg} />
        <div style={styles.heroOverlay}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', color: 'white', padding: '0 20px' }}
          >
            <span style={styles.heroPill}>About HomeEase</span>
            <h1 style={styles.heroTitle}>Empowering Homes with Trusted Care</h1>
            <p style={styles.heroDesc}>Building safer, more convenient connections between households and domestic staff.</p>
          </motion.div>
        </div>
      </section>

      {/* Metrics Section */}
      <section style={styles.metricsSection}>
        <div style={styles.container}>
          <div style={styles.metricsGrid}>
            {metrics.map((m, idx) => (
              <div key={idx} style={styles.metricCard}>
                <h2 style={styles.metricVal}>{m.value}</h2>
                <p style={styles.metricLabel}>{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section style={styles.cardsSection}>
        <div style={styles.container}>
          <h2 className="section-title">Core Pillars of Trust</h2>
          <p className="section-subtitle">Why thousands of families rely on HomeEase every day</p>

          <div style={styles.cardsGrid}>
            {cards.map((card, index) => (
              <motion.div
                key={index}
                className="he-card-hover"
                style={styles.card}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
              >
                <div style={styles.iconBox}>{card.icon}</div>
                <h3 style={styles.cardTitle}>{card.title}</h3>
                <p style={styles.cardDesc}>{card.description}</p>
              </motion.div>
            ))}
          </div>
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
    position: 'relative',
    width: '100%',
    height: '340px',
    backgroundColor: '#0f172a',
    overflow: 'hidden'
  },
  heroImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    opacity: '0.6'
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.3) 0%, rgba(15, 23, 42, 0.8) 100%)'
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
    color: '#cbd5e1',
    maxWidth: '600px',
    margin: '0 auto'
  },
  metricsSection: {
    padding: '40px 24px',
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e2e8f0'
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto'
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    textAlign: 'center'
  },
  metricCard: {
    padding: '20px'
  },
  metricVal: {
    fontSize: '32px',
    fontWeight: '800',
    color: '#00796b'
  },
  metricLabel: {
    fontSize: '14px',
    color: '#64748b',
    fontWeight: '500'
  },
  cardsSection: {
    padding: '70px 24px',
    backgroundColor: '#f8fafc'
  },
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px'
  },
  card: {
    padding: '36px 28px',
    borderRadius: '20px'
  },
  iconBox: {
    fontSize: '36px',
    marginBottom: '16px'
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: '700',
    marginBottom: '10px',
    color: '#0f172a'
  },
  cardDesc: {
    fontSize: '15px',
    color: '#64748b',
    lineHeight: '1.6'
  }
};
