import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../styles/navbar.css';

const MotionLink = motion(Link);

function Navbar() {
  const navigate = useNavigate();

  // ✅ check login status
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <h2 className="nav-logo">HomeEase</h2>

      <div className="nav-links">
        <MotionLink to="/" className="nav-link">Home</MotionLink>
        <MotionLink to="/services" className="nav-link">Services</MotionLink>
        <MotionLink to="/about" className="nav-link">About</MotionLink>
        <MotionLink to="/contact" className="nav-link">Contact</MotionLink>

        {!isLoggedIn ? (
          <>
            <MotionLink to="/login" className="nav-link">Login</MotionLink>
            <MotionLink to="/signup" className="nav-link">Signup</MotionLink>
          </>
        ) : (
          <motion.button
            className="nav-link logout-btn"
            onClick={handleLogout}
            whileHover={{ scale: 1.08 }}
          >
            Logout
          </motion.button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
