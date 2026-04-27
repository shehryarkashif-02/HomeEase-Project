import { motion } from "framer-motion";
import ServiceCard from "../components/ServiceCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import '../styles/services.css';

// service images
import maidImg from "../assets/images/maid.jpeg";
import cookImg from "../assets/images/chef.jpeg";
import driverImg from "../assets/images/driver.jpeg";
import guardImg from "../assets/images/security_guard.jpeg";

function Services() {
  const services = [
    { title: "Maid", description: "Professional maids for your home cleaning.", image: maidImg },
    { title: "Cook", description: "Experienced cooks to prepare delicious meals.", image: cookImg },
    { title: "Driver", description: "Reliable drivers for your transportation needs.", image: driverImg },
    { title: "Security Guard", description: "Trained security personnel for protection.", image: guardImg },
  ];

  return (
    <>
      <Navbar />

      <section className="services-page">
        <div className="container">
          <h2 className="page-title">Our Services</h2>

          <div className="services-grid">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  image={service.image}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Services;
