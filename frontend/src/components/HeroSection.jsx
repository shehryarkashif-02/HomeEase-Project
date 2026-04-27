import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import heroImage from '../assets/images/hero.jpeg'; // placeholder image
import '../styles/herosection.css';

function HeroSection() {
  const navigate = useNavigate();

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      style={styles.hero}
    >
      <div style={styles.container}>
        {/* Left: Text */}
        <div style={styles.left}>
          <h1 style={styles.title}>
            Reliable Home Services at Your Doorstep
          </h1>
          <p style={styles.subtitle}>
            Find trusted maids, cooks, drivers, and security guards with minimal effort.
          </p>

          <div style={styles.buttons}>
            <motion.button
              style={styles.primaryBtn}
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate('/signup')}
            >
              Get Started
            </motion.button>

            <motion.button
              style={styles.secondaryBtn}
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate('/login')}
            >
              Login
            </motion.button>
          </div>
        </div>

        {/* Right: Image */}
        <div style={styles.right}>
          <img src={heroImage} alt="Home Services" style={styles.heroImg} />
        </div>
      </div>
    </motion.section>
  );
}

const styles = {
  hero: {
    width: 'max',
    padding: '80px 20px',
    background: 'linear-gradient(135deg, #e0f7fa, #80cbc4)',
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    maxWidth: '1200px',
    margin: '0 auto',
    flexWrap: 'wrap',
  },
  left: {
    flex: '1',
    minWidth: '300px',
    marginBottom: '30px',
  },
  title: {
    fontSize: '42px',
    fontWeight: '700',
    marginBottom: '20px',
    color: '#004d40',
  },
  subtitle: {
    fontSize: '18px',
    marginBottom: '30px',
    color: '#00695c',
  },
  buttons: {
    display: 'flex',
    gap: '15px',
    flexWrap: 'wrap',
  },
  primaryBtn: {
    padding: '14px 28px',
    backgroundColor: '#00796b',
    color: 'white',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
  },
  secondaryBtn: {
    padding: '14px 28px',
    backgroundColor: 'white',
    color: '#00796b',
    border: '2px solid #00796b',
    borderRadius: '50px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
  },
  right: {
    flex: '1',
    minWidth: '300px',
    display: 'flex',
    justifyContent: 'center',
  },
  heroImg: {
    maxWidth: '100%',
    height: 'auto',
    borderRadius: '20px',
  },
};

export default HeroSection;
