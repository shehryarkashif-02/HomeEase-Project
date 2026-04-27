import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';

function About() {
  const cards = [
    {
      title: "Our Mission",
      description: "To connect families with trusted service providers effortlessly."
    },
    {
      title: "Our Vision",
      description: "To become the most reliable home service platform in Pakistan."
    },
    {
      title: "What We Do",
      description: "We provide verified maids, cooks, drivers, and security guards for your home and office needs."
    }
  ];

  return (
    <>
      <Navbar />
      
      

      <section style={styles.cardsSection}>
        {cards.map((card, index) => (
          <motion.div
            key={index}
            style={styles.card}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05, boxShadow: '0px 8px 20px rgba(170, 82, 82, 0.2)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.2, delay: index * 0.0 }}
          >
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </motion.div>
        ))}
      </section>

      <Footer />
    </>
  );
}

const styles = {
  hero: {
    textAlign: 'center',
    padding: '100px 20px',
    backgroundColor: '#e0f7fa'
  },
  cardsSection: {
    display: 'flex',
    justifyContent: 'center',
    gap: '30px',
    flexWrap: 'wrap',
    padding: '50px 20px'
  },
  card: {
    width: '300px',
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '10px',
    textAlign: 'center',
    backgroundColor: 'white'
  }
};

export default About;
