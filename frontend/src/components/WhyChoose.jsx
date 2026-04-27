import { motion } from 'framer-motion';

function WhyChoose() {
  const features = [
    {
      title: "Verified Service Providers",
      description: "All maids, cooks, drivers, and security guards are verified for your safety."
    },
    {
      title: "Serving Islamabad & Rawalpindi",
      description: "Currently offering services in these two cities with reliable providers."
    },
    {
      title: "Easy Booking",
      description: "Book services easily with just a few clicks after login."
    },
    {
      title: "Feedback & Ratings",
      description: "Check previous reviews to make informed decisions before booking."
    }
  ];

  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>Why Choose HomeEase?</h2>

      <div style={styles.features}>
        {features.map((feature, index) => (
          <motion.div
            key={index}
            style={styles.feature}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05, boxShadow: '0px 8px 20px rgba(0,0,0,0.2)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: { padding: '70px 20px', textAlign: 'center' },
  heading: { fontSize: '30px', marginBottom: '40px' },
  features: { display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' },
  feature: { width: '250px', padding: '20px', border: '1px solid #2dd8c1ff', borderRadius: '8px', textAlign: 'center' }
};

export default WhyChoose;
