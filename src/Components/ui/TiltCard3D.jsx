import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Hardware-accelerated CSS 3D perspective tilt card with dynamic specular sheen.
 * Respects prefers-reduced-motion automatically.
 */
const TiltCard3D = ({
  children,
  className = "",
  maxTilt = 8,
  glare = true,
  style = {},
}) => {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });

  const handleMove = (e) => {
    if (!cardRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - y) * maxTilt * 2;

    setTransform({
      rotateX,
      rotateY,
      glareX: x * 100,
      glareY: y * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setTransform({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  return (
    <motion.div
      ref={cardRef}
      className={`tilt-card-3d ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{
        rotateX: transform.rotateX,
        rotateY: transform.rotateY,
        scale: transform.active ? 1.02 : 1,
      }}
      transition={{ type: "spring", stiffness: 260, damping: 24, mass: 0.6 }}
      style={{
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
        ...style,
      }}
    >
      {children}
      {glare && (
        <span
          aria-hidden="true"
          className="tilt-card-glare"
          style={{
            opacity: transform.active ? 0.22 : 0,
            background: `radial-gradient(circle at ${transform.glareX}% ${transform.glareY}%, rgba(255, 255, 255, 0.55), transparent 60%)`,
          }}
        />
      )}
    </motion.div>
  );
};

export default TiltCard3D;
