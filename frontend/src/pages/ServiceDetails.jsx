import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import "../styles/servicedetails.css";

// Service images
import maidImg from "../assets/images/maid.jpeg";
import cookImg from "../assets/images/chef.jpeg";
import driverImg from "../assets/images/driver.jpeg";
import guardImg from "../assets/images/security_guard.jpeg";

function ServiceDetails() {
  const { serviceName } = useParams();
  const navigate = useNavigate();

  const services = {
    Maid: { description: "Daily household cleaning and assistance.", image: maidImg },
    Cook: { description: "Experienced cooks for home-made local and continental meals.", image: cookImg },
    Driver: { description: "Personal and family drivers.", image: driverImg },
    "Security Guard": { description: "Trusted home & office security.", image: guardImg },
  };

  const service = services[serviceName];

  if (!service) {
    return (
      <>
        <Navbar />
        <div className="not-found">
          <h2>Service not found</h2>
          <button className="back-btn" onClick={() => navigate("/services")}>Back to Services</button>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <motion.section
        className="service-details-section"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="service-details-container">
          <img src={service.image} alt={serviceName} className="service-details-image" />
          <h2 className="service-details-title">{serviceName}</h2>
          <p className="service-details-description">{service.description}</p>
          <div className="service-details-buttons">
            <button className="book-btn" onClick={() => navigate("/login")}>
              Login to Book
            </button>
            <button className="back-btn" onClick={() => navigate("/services")}>
              Back to Services
            </button>
          </div>
        </div>
      </motion.section>

      <Footer />
    </>
  );
}

export default ServiceDetails;
