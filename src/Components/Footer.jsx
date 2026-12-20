import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaWhatsapp, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { useTranslation } from "../hooks/useTranslation";
import { navLinks } from "../utils/navigation";
import { siteConfig, buildWhatsAppUrl } from "../utils/siteConfig";
import { travelPlaces } from "../utils/packageData";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <motion.footer
      className="app-footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="container-dd">
        <div className="footer-grid-dd">
          <div>
            <h2 style={{ fontSize: "1.45rem", fontWeight: 800, marginBottom: "0.85rem", color: "#fff" }}>
              {t("header.pageTitle")}
            </h2>
            <p className="text-muted-dd" style={{ fontSize: "0.92rem", lineHeight: 1.75, maxWidth: "340px" }}>
              Comfortable car rentals, Vizag airport pickups, and private tour travel across Visakhapatnam, Andhra Pradesh, and Odisha.
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand btn-sm-dd"
              style={{ marginTop: "1rem" }}
            >
              <FaWhatsapp size={17} aria-hidden="true" />
              Book Your Ride
            </a>
          </div>

          <div>
            <h3 className="footer-heading">Navigation</h3>
            <ul className="footer-links-list">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>{t(link.key)}</Link>
                </li>
              ))}
              <li>
                <a href="/#our-services">Our Services</a>
              </li>
              <li>
                <a href="/#how-it-works">How It Works</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Services &amp; Tours</h3>
            <ul className="footer-links-list">
              {travelPlaces.map((place) => (
                <li key={place.key}>
                  <Link to={place.path}>{t(place.titleKey)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Contact</h3>
            <ul className="footer-links-list" style={{ gap: "0.75rem" }}>
              <li>
                <a href={`tel:${siteConfig.phoneRaw}`} style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem" }}>
                  <FaPhoneAlt size={13} className="text-accent" aria-hidden="true" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem" }}>
                  <FaEnvelope size={13} className="text-accent" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "0.55rem", fontSize: "0.86rem", color: "#94a3b8", lineHeight: 1.6 }}>
                <FaMapMarkerAlt size={14} className="text-accent" style={{ marginTop: "0.2rem", flexShrink: 0 }} aria-hidden="true" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-dd">
          <span>&copy; {new Date().getFullYear()} {siteConfig.siteName}. All rights reserved.</span>
          <span>Visakhapatnam · Araku Valley · Lambasingi · Vanajangi · Odisha</span>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
