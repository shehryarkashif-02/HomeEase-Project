import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert("Signup submitted! (Simulation only)");
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
  };

  return (
    <>
      <Navbar />

      <section style={styles.section}>
        <motion.div
          style={styles.card}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 style={styles.heading}>Create Your Account</h2>
          <p style={styles.subheading}>Join HomeEase and get trusted home services</p>
          <form style={styles.form} onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <motion.button
              type="submit"
              style={styles.button}
              whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}
            >
              Sign Up
            </motion.button>
          </form>
          <p style={styles.loginText}>
            Already have an account? <Link to="/login" style={styles.loginLink}>Login</Link>
          </p>
        </motion.div>
      </section>

      <Footer />
    </>
  );
}

const styles = {
  section: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '85vh',
    padding: '50px 20px',
    background: 'linear-gradient(130deg, #5dc45dff, #4876b3ff)',
  },
  card: {
    width: '420px',
    padding: '40px 30px',
    backgroundColor: 'white',
    borderRadius: '15px',
    boxShadow: '0 15px 35px rgba(0,0,0,0.15)',
    textAlign: 'center',
  },
  heading: {
    fontSize: '28px',
    fontWeight: '600',
    marginBottom: '10px',
    color: '#00796b'
  },
  subheading: {
    fontSize: '15px',
    color: '#555',
    marginBottom: '25px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px'
  },
  input: {
    width: 'center',
    padding: '14px 15px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '15px',
    transition: 'all 0.3s ease',
    outline: 'none'
  },
  button: {
    padding: '14px',
    border: 'none',
    borderRadius: '10px',
    backgroundColor: '#00796b',
    color: 'white',
    fontSize: '16px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  loginText: {
    marginTop: '20px',
    fontSize: '15px',
    color: '#555'
  },
  loginLink: {
    color: '#00796b',
    fontWeight: '500',
    textDecoration: 'none'
  }
};

export default Signup;
