import { motion } from "framer-motion";
import "../styles/provider-preview-card.css";

function ProviderPreviewCard({ name, experience, rating, image }) {
  return (
    <motion.div
      className="provider-card"
      whileHover={{ scale: 1.03 }}
    >
      <div className="provider-image-wrapper">
        <img src={image} alt={name} />
        <div className="provider-lock">🔒 Login to View</div>
      </div>

      <h4>{name}</h4>
      <p>{experience} years experience</p>
      <p className="rating">⭐ {rating}</p>
    </motion.div>
  );
}

export default ProviderPreviewCard;
