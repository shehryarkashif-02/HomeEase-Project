import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function ServiceCard({ title, description, image }) {
  const navigate = useNavigate();

  const slug = title.toLowerCase().replace(/\s+/g, "-");

  return (
    <motion.div
      className="service-card"
      whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(0,0,0,0.15)" }}
      onClick={() => navigate(`/services/${slug}`)}
      style={{ cursor: "pointer" }}
    >
      <img src={image} alt={title} className="service-image" />

      <h3>{title}</h3>
      <p>{description}</p>

      <button
        className="btn-primary"
        onClick={(e) => {
          e.stopPropagation();
          navigate("/login");
        }}
      >
        Login to Book
      </button>
    </motion.div>
  );
}

export default ServiceCard;
