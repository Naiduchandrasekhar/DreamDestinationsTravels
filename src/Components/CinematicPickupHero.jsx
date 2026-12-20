import React, { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowRight, FaPause, FaPlay, FaWhatsapp } from "react-icons/fa";
import { buildWhatsAppUrl } from "../utils/siteConfig";
import { isWebGLAvailable, WebGLErrorBoundary } from "./three/WebGLFallback";

const AirportAtmosphere3D = lazy(() => import("./three/AirportAtmosphere3D"));

const SCENE_DURATION_MS = 5500;

const CinematicPickupHero = ({ scenes, theme, onExplore }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [canWebGL, setCanWebGL] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmallMobile = window.matchMedia("(max-width: 640px)").matches;
    setCanWebGL(!prefersReduced && !isSmallMobile && isWebGLAvailable());
    if (prefersReduced) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % scenes.length);
    }, SCENE_DURATION_MS);
    return () => clearInterval(timer);
  }, [playing, scenes.length]);

  const handleMouseMove = (e) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  const currentScene = scenes[activeIndex];

  return (
    <section
      className="hero-dd cinema-hero"
      id="hero-section"
      aria-label="Dream Destination Travels car rental story"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
    >
      {/* Crossfading photorealistic automotive scenes with slow Ken Burns + 3D parallax */}
      <div className="hero-media-stage" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentScene.id}
            className="hero-photo-layer"
            initial={{ opacity: 0, scale: 1.09 }}
            animate={{
              opacity: 1,
              scale: 1.03,
              x: tilt.x * -14,
              y: tilt.y * -8,
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.65, ease: "easeInOut" },
              scale: { duration: 5.8, ease: "linear" },
              x: { type: "spring", stiffness: 60, damping: 20 },
              y: { type: "spring", stiffness: 60, damping: 20 },
            }}
            style={{
              backgroundImage: `url(${currentScene.image})`,
              backgroundPosition: currentScene.position || "62% center",
            }}
          />
        </AnimatePresence>
      </div>

      {/* Subtle transparent WebGL atmospheric shimmer (never hides the real photography) */}
      {canWebGL && (
        <WebGLErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <AirportAtmosphere3D theme={theme} />
          </Suspense>
        </WebGLErrorBoundary>
      )}

      <div className="hero-vignette" aria-hidden="true" />

      {/* Editorial Hero Content */}
      <div className="container-dd hero-content-grid">
        <div className="hero-copy">
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span>Dream Destination Travels</span>
          </motion.div>

          <motion.h1
            className="hero-title-dd"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            Your Journey,{" "}
            <span className="hero-title-gradient">Our Drive.</span>
          </motion.h1>

          <motion.p
            className="hero-subtitle-dd"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
          >
            Discover comfortable and convenient car rentals with Dream Destination Travels. From city rides and airport transfers to outstation journeys, we&apos;re here to make every trip a better experience.
          </motion.p>

          <motion.div
            className="hero-cta-row"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
          >
            <a
              href={buildWhatsAppUrl("Hello! I would like to book a ride with Dream Destination Travels.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand"
            >
              <FaWhatsapp size={19} aria-hidden="true" />
              Book Your Ride
            </a>
            <button type="button" className="btn-ghost" onClick={onExplore}>
              Explore Our Services
              <FaArrowRight size={15} aria-hidden="true" />
            </button>
          </motion.div>

          {/* Subtle active scene caption */}
          <AnimatePresence mode="wait">
            <motion.p
              key={currentScene.id}
              className="hero-scene-caption"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4 }}
            >
              <strong>{currentScene.step}</strong> · {currentScene.caption}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Cinematic Storyboard Controls */}
      <div className="hero-storyboard-bar" role="tablist" aria-label="Pickup story chapters">
        {scenes.map((scene, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={scene.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`storyboard-tab ${isActive ? "active" : ""}`}
              onClick={() => setActiveIndex(idx)}
            >
              <span className="storyboard-tab-label">
                <span className="storyboard-tab-num">{scene.step}</span>
                <span>{scene.label}</span>
              </span>
              <span className="storyboard-progress-track" aria-hidden="true">
                {isActive && (
                  <motion.span
                    key={`${activeIndex}-${playing}`}
                    className="storyboard-progress-fill"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: playing ? 1 : 0.35 }}
                    transition={{
                      duration: playing ? SCENE_DURATION_MS / 1000 : 0.2,
                      ease: "linear",
                    }}
                  />
                )}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          className="storyboard-play-btn"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause story sequence" : "Play story sequence"}
        >
          {playing ? <FaPause size={11} /> : <FaPlay size={11} />}
        </button>
      </div>
    </section>
  );
};

export default CinematicPickupHero;
