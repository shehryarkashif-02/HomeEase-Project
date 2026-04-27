import { motion } from "framer-motion";
import ServiceCard from "./ServiceCard";
import "../styles/services.css";

// service images
import maidImg from "../assets/images/maid.jpeg";
import cookImg from "../assets/images/chef.jpeg";
import driverImg from "../assets/images/driver.jpeg";
import guardImg from "../assets/images/security_guard.jpeg";

function ServicesPreview() {
  const services = [
    {
      title: "Cook",
      description: "Experienced cooks for home-made local and continental meals.",
      image: cookImg,
    },
    {
      title: "Maid",
      description: "Daily household cleaning and assistance.",
      image: maidImg,
    },
    {
      title: "Driver",
      description: "Personal and family drivers.",
      image: driverImg,
    },
    {
      title: "Security Guard",
      description: "Trusted home & office security.",
      image: guardImg,
    },
  ];

  return (
    <section className="services-preview">
      <h2 className="page-title">Our Services</h2>

      <div className="services-grid">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
          >
            <ServiceCard
              title={service.title}
              description={service.description}
              image={service.image}
            />
          </motion.div>
        ))}
      </div>

      <p className="services-note">
        * Please login or signup to book a service
      </p>
    </section>
  );
}

export default ServicesPreview;
