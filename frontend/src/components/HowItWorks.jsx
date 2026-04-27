import { motion } from 'framer-motion';

function HowItWorks() {
  const steps = [
    { title: "1. Sign Up", description: "Create an account as a family or service provider." },
    { title: "2. Choose Service", description: "Browse services and select the one that fits your needs." },
    { title: "3. Book & Manage", description: "Book services, track tasks, and give feedback." }
  ];

  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>How HomeEase Works</h2>

      <div style={styles.steps}>
        {steps.map((step, index) => (
          <motion.div
            key={index}
            style={styles.step}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05, boxShadow: '0px 8px 20px rgba(0,0,0,0.2)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: { padding: '70px 20px', textAlign: 'center' },
  heading: { fontSize: '30px', marginBottom: '40px' },
  steps: { display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' },
  step: {
    width: '260px',
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    textAlign: 'center'
  }
};

export default HowItWorks;
