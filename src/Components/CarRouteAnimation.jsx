import React from "react";
import { motion } from "framer-motion";
import {
  FaCarSide,
  FaLuggageCart,
  FaPlaneArrival,
  FaRoute,
  FaUserTie,
  FaWhatsapp,
} from "react-icons/fa";
import TiltCard3D from "./ui/TiltCard3D";
import {
  arakuLandscape,
  lambasingiImg,
  odishaKonarkImg,
  vizagAirportHero,
  vizagCity,
} from "../utils/images";
import { buildWhatsAppUrl } from "../utils/siteConfig";

const PICKUP_STEPS = [
  {
    num: "01",
    title: "Arrive at Vizag Airport",
    desc: "Step out of the arrivals terminal in Visakhapatnam without waiting in taxi queues.",
    icon: FaPlaneArrival,
  },
  {
    num: "02",
    title: "Meet Your Driver at the Pickup Point",
    desc: "Connect directly with your assigned driver coordinated through WhatsApp or phone.",
    icon: FaUserTie,
  },
  {
    num: "03",
    title: "Get Into Your Pre-Arranged Vehicle",
    desc: "Load your luggage comfortably into a clean, pre-booked AC sedan, SUV, or van.",
    icon: FaLuggageCart,
  },
  {
    num: "04",
    title: "Enjoy a Comfortable Journey",
    desc: "Head straight to your hotel, home, city destination, or hill-station getaway.",
    icon: FaCarSide,
  },
];

const POPULAR_ROUTES = [
  {
    title: "Vizag Airport → City & Hotels",
    meta: "Visakhapatnam",
    desc: "Direct doorstep drop across RK Beach, Rushikonda, city neighborhoods, and hotels.",
    image: vizagCity,
  },
  {
    title: "Vizag Airport → Araku Valley",
    meta: "Hill Station Route",
    desc: "Scenic private drive from the airport directly into the Eastern Ghats and Araku Valley.",
    image: arakuLandscape,
  },
  {
    title: "Vizag Airport → Lambasingi & Vanajangi",
    meta: "Morning Trips",
    desc: "Comfortable private rides for misty mountain viewpoints and sunrise escapes.",
    image: lambasingiImg,
  },
  {
    title: "Vizag Airport → Odisha Tours",
    meta: "Regional Travel",
    desc: "Multi-stop travel toward Konark, Puri, Bhubaneswar, and neighboring destinations.",
    image: odishaKonarkImg,
  },
];

const CarRouteAnimation = () => {
  return (
    <motion.section
      id="airport-pickup"
      className="section-dd"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7 }}
      aria-labelledby="airport-pickup-heading"
    >
      <div className="container-dd">
        <div className="section-header-dd">
          <span className="eyebrow">
            <FaPlaneArrival size={13} aria-hidden="true" />
            Featured Experience
          </span>
          <h2 id="airport-pickup-heading" className="section-title-dd">
            Pickups from Vizag Airport, Hassle-Free.
          </h2>
          <p className="section-subtitle-dd">
            A clear, simple arrival experience designed to take you from Visakhapatnam Airport straight to your destination in comfort.
          </p>
        </div>

        {/* Visual Split Storytelling Panel */}
        <div className="airport-feature-panel">
          <TiltCard3D className="airport-feature-visual" maxTilt={4}>
            <img
              src={vizagAirportHero}
              alt="Visakhapatnam Airport arrivals pickup with chauffeur welcoming a passenger with luggage beside a white SUV"
              loading="lazy"
              decoding="async"
              width="1200"
              height="675"
            />
            <div className="airport-feature-caption">
              <span>Visakhapatnam Airport Arrivals</span>
              <strong>Pre-arranged curbside pickup</strong>
            </div>
          </TiltCard3D>

          <div className="airport-steps-vertical">
            {PICKUP_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  className="airport-story-step"
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div className="airport-story-icon" aria-hidden="true">
                    <Icon size={17} />
                  </div>
                  <div>
                    <span className="airport-story-num">Step {step.num}</span>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Popular Pickup Connections */}
        <div className="airport-routes-grid" style={{ marginTop: "2.5rem" }}>
          {POPULAR_ROUTES.map((route, idx) => (
            <motion.div
              key={route.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
            >
              <TiltCard3D className="airport-route-card" maxTilt={6}>
                <div className="airport-route-media">
                  <img
                    src={route.image}
                    alt={route.title}
                    loading="lazy"
                    decoding="async"
                    width="560"
                    height="320"
                  />
                  <div className="tour-card-gradient" aria-hidden="true" />
                  <span className="airport-route-dist">
                    <FaRoute size={11} aria-hidden="true" />
                    {route.meta}
                  </span>
                </div>
                <div className="tour-card-body">
                  <h3 style={{ fontSize: "1.08rem" }}>{route.title}</h3>
                  <p style={{ fontSize: "0.88rem" }}>{route.desc}</p>
                  <a
                    href={buildWhatsAppUrl(`Hello, I would like to inquire about: ${route.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost btn-sm-dd"
                    style={{ alignSelf: "flex-start" }}
                  >
                    <FaWhatsapp size={14} aria-hidden="true" />
                    Request Quote
                  </a>
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default CarRouteAnimation;
