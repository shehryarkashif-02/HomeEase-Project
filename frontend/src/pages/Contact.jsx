import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { useState } from 'react';
import background from '../assets/images/background.jpeg'; // your background image path

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted! (Simulation only)");
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <>
      <Navbar />

      <section style={{ ...styles.section, backgroundImage: `url(${background})` }}>
        <div style={styles.container}>

          {/* Left: Form */}
          <motion.div
            style={styles.contactBox}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Get In Touch</h2>
            <hr style={styles.divider} />
            <form style={styles.form} onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                style={styles.input}
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                style={styles.input}
              />
              <textarea
                name="message"
                placeholder="Your Message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
                style={styles.textarea}
              />
              <motion.input
                type="submit"
                value="Send Message"
                whileHover={{ scale: 1.05, backgroundColor: '#0056b3' }}
                style={styles.submitButton}
              />
            </form>
          </motion.div>

          {/* Right: Contact Info */}
          <motion.div
            style={styles.contactBox}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2>Contact Info</h2>
            <hr style={styles.divider} />
            <p><strong>Phone 📞:</strong>  0301-5294310</p>
            <p><strong>Phone 📞:</strong>  0301-6456265</p>
            <p><strong>Timings:</strong> Mon-Sat 9:00 am - 10:00 pm</p>
            <p>
              <strong>Email 📧:</strong>{" "}
              <a href="mailto:info@homeease.com">  info@homeease.com</a>
            </p>
          </motion.div>

        </div>
      </section>

      <Footer />
    </>
  );
}

const styles = {
  section: {
    padding: '100px 20px',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: '',
    color: '#030303ff',
    minHeight: '0vh'
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '40px',
    maxWidth: '1100px',
    margin: '0 auto',
  },
  contactBox: {
    flex: '1',
    minWidth: '300px',
    backgroundColor: 'rgba(175, 207, 194, 0.85)',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 0 20px rgba(255,255,255,0.1)',
    transition: 'all 0.1s ease'
  },
  divider: {
    margin: '10px 0 20px',
    border: '1px solid #0c0c0cff'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  input: {
    width: '100%',
    padding: '12px',
    borderRadius: '6px',
    border: 'none',
    fontSize: '1rem',
    transition: 'all 0.3s ease'
  },
  textarea: {
    width: '100%',
    padding: '12px',
    borderRadius: '6px',
    border: 'none',
    fontSize: '1rem',
    transition: 'all 0.3s ease'
  },
  submitButton: {
    marginTop: '10px',
    padding: '12px 20px',
    border: 'none',
    borderRadius: '8px',
    backgroundColor: '#007BFF',
    color: 'white',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  }
};

export default Contact;
