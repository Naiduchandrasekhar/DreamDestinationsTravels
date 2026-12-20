import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { arakuLandscape } from "../utils/images";
import TiltCard3D from "./ui/TiltCard3D";

const TourCard = ({ image, title, description, path, tag, meta }) => {
  const [imgSrc, setImgSrc] = useState(image);

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-40px" }}
      style={{ height: "100%" }}
    >
      <TiltCard3D className="tour-card-dd" maxTilt={7}>
        <div className="tour-card-media">
          <img
            src={imgSrc}
            alt={title}
            loading="lazy"
            decoding="async"
            width="600"
            height="360"
            onError={() => setImgSrc(arakuLandscape)}
          />
          <div className="tour-card-gradient" aria-hidden="true" />
          {tag && <span className="tour-card-tag">{tag}</span>}
          {meta && <span className="tour-card-meta">{meta}</span>}
        </div>
        <div className="tour-card-body">
          <h3>{title}</h3>
          <p>{description}</p>
          <Link to={path} className="btn-ghost btn-sm-dd" style={{ alignSelf: "flex-start" }}>
            Explore Package
            <FiArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </TiltCard3D>
    </motion.div>
  );
};

export default TourCard;
