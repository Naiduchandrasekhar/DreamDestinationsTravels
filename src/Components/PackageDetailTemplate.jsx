import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaCalendarAlt,
  FaCheckCircle,
  FaClock,
  FaMapMarkerAlt,
  FaMountain,
  FaUsers,
  FaWhatsapp,
} from "react-icons/fa";
import SEOHead from "./SEOHead";
import TiltCard3D from "./ui/TiltCard3D";
import { buildWhatsAppUrl, siteConfig } from "../utils/siteConfig";

const PackageDetailTemplate = ({ pkg, seo }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pkg.path]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.title,
    description: pkg.subtitle,
    url: `${siteConfig.siteUrl}${pkg.path}`,
    provider: {
      "@type": "TravelAgency",
      name: siteConfig.siteName,
      telephone: siteConfig.phoneRaw,
    },
  };

  return (
    <article>
      <SEOHead
        title={seo.title}
        description={seo.description}
        path={pkg.path}
        image="/og-share.jpg"
        structuredData={structuredData}
      />

      {/* Full-bleed destination hero */}
      <section className="package-hero">
        <img
          src={pkg.heroImage}
          alt={pkg.title}
          className="package-hero-bg"
          width="1200"
          height="675"
        />
        <div className="package-hero-overlay" aria-hidden="true" />
        <div className="container-dd" style={{ position: "relative", zIndex: 2 }}>
          <Link to="/#tour-packages" className="btn-ghost btn-sm-dd" style={{ marginBottom: "1.4rem" }}>
            <FaArrowLeft size={12} aria-hidden="true" />
            All Tour Packages
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", fontWeight: 800, marginBottom: "0.85rem" }}
          >
            {pkg.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ maxWidth: "720px", fontSize: "1.08rem", color: "rgba(226, 232, 240, 0.9)", margin: 0 }}
          >
            {pkg.subtitle}
          </motion.p>

          <div className="package-meta-pills">
            <span className="package-meta-pill">
              <FaClock className="text-accent" aria-hidden="true" />
              {pkg.duration}
            </span>
            <span className="package-meta-pill">
              <FaMountain className="text-accent" aria-hidden="true" />
              {pkg.elevation}
            </span>
            <span className="package-meta-pill">
              <FaCalendarAlt className="text-accent" aria-hidden="true" />
              Best: {pkg.bestTime}
            </span>
          </div>
        </div>
      </section>

      <section className="section-dd" style={{ paddingTop: "3.5rem" }}>
        <div className="container-dd">
          {/* Highlights & Inclusions */}
          <div className="package-info-grid">
            <TiltCard3D className="glass-panel" maxTilt={4} style={{ padding: "1.8rem" }}>
              <h2 style={{ fontSize: "1.35rem", marginBottom: "1.1rem" }}>Key Sightseeing Highlights</h2>
              <ul className="package-list">
                {pkg.highlights.map((item) => (
                  <li key={item}>
                    <FaMapMarkerAlt size={14} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </TiltCard3D>

            <TiltCard3D className="glass-panel" maxTilt={4} style={{ padding: "1.8rem" }}>
              <h2 style={{ fontSize: "1.35rem", marginBottom: "1.1rem" }}>Package Inclusions</h2>
              <ul className="package-list">
                {pkg.inclusions.map((item) => (
                  <li key={item}>
                    <FaCheckCircle size={14} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </TiltCard3D>
          </div>

          {/* Photo Gallery */}
          {pkg.gallery && pkg.gallery.length > 0 && (
            <div style={{ marginBottom: "3.5rem" }}>
              <h2 style={{ fontSize: "1.6rem", marginBottom: "1.2rem" }}>Destination Gallery</h2>
              <div className="package-gallery">
                {pkg.gallery.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`${pkg.title} view ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                    width="480"
                    height="300"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Available Vehicles Pricing Grid */}
          <div style={{ marginBottom: "2.5rem" }}>
            <h2 style={{ fontSize: "1.8rem", marginBottom: "0.4rem" }}>Available Vehicles &amp; Pricing</h2>
            <p className="text-muted-dd" style={{ marginBottom: "1.75rem" }}>
              Choose the right ride for your group size. Toll and parking charges are excluded.
            </p>

            <div className="package-vehicles-grid">
              {pkg.carPackages.map((car, index) => (
                <motion.div
                  key={`${car.name}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                >
                  <TiltCard3D className="car-card-dd" maxTilt={6}>
                    <div className="car-card-media">
                      <span className="car-category-pill">{car.offer || car.type}</span>
                      <span className="car-price-pill">{car.price}</span>
                      <img
                        src={car.image}
                        alt={car.name}
                        loading="lazy"
                        decoding="async"
                        width="400"
                        height="240"
                      />
                    </div>
                    <div className="car-card-body">
                      <h3 className="car-card-title">{car.name}</h3>
                      <p className="text-muted-dd" style={{ fontSize: "0.88rem", flex: 1, marginBottom: "1rem" }}>
                        {car.description}
                      </p>
                      <div className="car-specs-row">
                        <span className="car-spec-item">
                          <FaUsers size={13} aria-hidden="true" />
                          {car.pax}
                        </span>
                        {car.location ? (
                          <span className="car-spec-item">
                            <FaMapMarkerAlt size={12} aria-hidden="true" />
                            {car.location}
                          </span>
                        ) : (
                          <span className="car-spec-item">{car.type}</span>
                        )}
                      </div>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello! I would like to book the ${pkg.title} using ${car.name} (${car.price}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-brand btn-sm-dd"
                        style={{ width: "100%" }}
                      >
                        <FaWhatsapp size={16} aria-hidden="true" />
                        Book This Package
                      </a>
                    </div>
                  </TiltCard3D>
                </motion.div>
              ))}
            </div>
          </div>

          <div
            className="glass-panel"
            style={{
              padding: "2.25rem",
              textAlign: "center",
              background: "linear-gradient(135deg, rgba(245, 158, 11, 0.14), rgba(14, 165, 233, 0.1))",
              borderColor: "var(--border-accent)",
            }}
          >
            <h2 style={{ fontSize: "1.65rem", marginBottom: "0.6rem" }}>Need a Custom Itinerary?</h2>
            <p className="text-muted-dd" style={{ maxWidth: "560px", margin: "0 auto 1.4rem" }}>
              Tell us your travel dates, group size, and pickup location — we will tailor your route and share a transparent quote instantly.
            </p>
            <a
              href={buildWhatsAppUrl(`Hello! Please share a custom itinerary quote for ${pkg.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand"
            >
              <FaWhatsapp size={18} aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </article>
  );
};

export default PackageDetailTemplate;
