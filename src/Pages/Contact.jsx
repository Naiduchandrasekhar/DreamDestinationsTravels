import React, { useEffect, useState } from "react";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import SEOHead from "../Components/SEOHead";
import TiltCard3D from "../Components/ui/TiltCard3D";
import { useTranslation } from "../hooks/useTranslation";
import { meta } from "../utils/metaData";
import { undrawContactUs } from "../utils/images";
import { buildWhatsAppUrl, siteConfig } from "../utils/siteConfig";

const Contact = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "Airport Pickup",
    message: "",
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const summary = `Hello Dream Destinations Travels!\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nDetails: ${form.message || "Please share availability and pricing."}`;
    window.open(buildWhatsAppUrl(summary), "_blank", "noopener,noreferrer");
  };

  const contactStructuredData = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: siteConfig.siteName,
    url: `${siteConfig.siteUrl}/Contact`,
    telephone: siteConfig.phoneRaw,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.streetAddress,
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.region,
      postalCode: siteConfig.postalCode,
      addressCountry: siteConfig.country,
    },
  };

  return (
    <section className="section-dd page-offset">
      <SEOHead
        title={meta.contact.title}
        description={meta.contact.description}
        path={meta.contact.path}
        image="/og-share.jpg"
        structuredData={contactStructuredData}
      />

      <div className="container-dd">
        <div className="section-header-dd">
          <span className="eyebrow">Direct Booking &amp; Support</span>
          <h1 className="section-title-dd">{t("contact.title")}</h1>
          <p className="section-subtitle-dd">{t("contact.intro")}</p>
        </div>

        <div className="contact-grid">
          <TiltCard3D className="glass-panel" maxTilt={4} style={{ padding: "2rem" }}>
            <h2 style={{ fontSize: "1.4rem", marginBottom: "1.25rem" }}>Reach Us Directly</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1.5rem" }}>
              <a href={`mailto:${siteConfig.email}`} className="contact-item">
                <span className="contact-icon" aria-hidden="true">
                  <FaEnvelope />
                </span>
                <span>
                  <strong style={{ display: "block", color: "#fff" }}>{t("contact.emailLabel")}</strong>
                  <span className="text-muted-dd" style={{ wordBreak: "break-all" }}>
                    {siteConfig.email}
                  </span>
                </span>
              </a>

              <a href={`tel:${siteConfig.phoneRaw}`} className="contact-item">
                <span className="contact-icon" aria-hidden="true">
                  <FaPhoneAlt />
                </span>
                <span>
                  <strong style={{ display: "block", color: "#fff" }}>{t("contact.phoneLabel")}</strong>
                  <span className="text-muted-dd">{siteConfig.phoneDisplay}</span>
                </span>
              </a>

              <div className="contact-item">
                <span className="contact-icon" aria-hidden="true">
                  <FaMapMarkerAlt />
                </span>
                <span>
                  <strong style={{ display: "block", color: "#fff" }}>{t("contact.addressLabel")}</strong>
                  <span className="text-muted-dd" style={{ fontSize: "0.92rem", lineHeight: 1.6 }}>
                    {siteConfig.address}
                  </span>
                </span>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <img
                src={undrawContactUs}
                alt="Customer support illustration"
                loading="lazy"
                decoding="async"
                width="260"
                height="180"
                style={{ maxWidth: "240px", borderRadius: "14px", opacity: 0.92 }}
              />
            </div>
          </TiltCard3D>

          <TiltCard3D className="glass-panel" maxTilt={3} style={{ padding: "2rem" }}>
            <h2 style={{ fontSize: "1.4rem", marginBottom: "0.45rem" }}>{t("contact.formTitle")}</h2>
            <p className="text-muted-dd" style={{ fontSize: "0.9rem", marginBottom: "1.5rem" }}>
              Fill out your trip details and send directly to our WhatsApp desk for an immediate quote.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="dd-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  className="dd-input"
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="dd-field">
                <label htmlFor="contact-phone">Phone / WhatsApp Number</label>
                <input
                  id="contact-phone"
                  className="dd-input"
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              <div className="dd-field">
                <label htmlFor="contact-service">Service Type</label>
                <select
                  id="contact-service"
                  className="dd-select"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  <option>Airport Pickup</option>
                  <option>Araku Valley Tour</option>
                  <option>Lambasingi Tour</option>
                  <option>Vanajangi Sunrise Tour</option>
                  <option>Vizag Temple Tour</option>
                  <option>Vizag City Sightseeing</option>
                  <option>Odisha Heritage Tour</option>
                  <option>Outstation Car Rental</option>
                </select>
              </div>

              <div className="dd-field">
                <label htmlFor="contact-message">Trip Details (Dates, Passengers, Pickup)</label>
                <textarea
                  id="contact-message"
                  className="dd-textarea"
                  rows="4"
                  placeholder="e.g., 2 adults & 2 kids, pickup from Vizag Airport on Saturday morning..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-brand" style={{ width: "100%" }}>
                <FaWhatsapp size={18} aria-hidden="true" />
                Send Inquiry via WhatsApp
              </button>
            </form>
          </TiltCard3D>
        </div>

        <div>
          <h2 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>{t("contact.ourLocation")}</h2>
          <div className="map-frame-wrap">
            <iframe
              title="Dream Destinations Travels office location on Google Maps"
              src={siteConfig.googleMapEmbed}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
