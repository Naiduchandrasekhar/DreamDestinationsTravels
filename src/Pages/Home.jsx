import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCalendarCheck,
  FaCarSide,
  FaCheckCircle,
  FaComments,
  FaHandshake,
  FaMapMarkedAlt,
  FaPhoneAlt,
  FaPlaneArrival,
  FaRoute,
  FaShieldAlt,
  FaUserTie,
  FaWhatsapp,
} from "react-icons/fa";
import SEOHead from "../Components/SEOHead";
import CinematicPickupHero from "../Components/CinematicPickupHero";
import TourCard from "../Components/TourCard";
import AllCars from "../Components/AllCars";
import CarRouteAnimation from "../Components/CarRouteAnimation";
import TiltCard3D from "../Components/ui/TiltCard3D";
import { useTranslation } from "../hooks/useTranslation";
import { useTheme } from "../context/ThemeContext";
import { meta } from "../utils/metaData";
import {
  arakuLandscape,
  coastalSuvHero,
  heroSceneJourney,
  heroScenePickup,
  innovaCrystaCarwaleImage,
  vizagAirportHero,
  vizagCity,
  vizagTempleImg,
} from "../utils/images";
import { travelPlaces } from "../utils/packageData";
import { buildWhatsAppUrl, siteConfig } from "../utils/siteConfig";

gsap.registerPlugin(ScrollTrigger);

const HERO_SCENES = [
  {
    id: "on-the-way",
    step: "01",
    label: "On the Way",
    caption: "A clean executive SUV heading along the coastal road to meet you.",
    image: coastalSuvHero,
    position: "65% center",
  },
  {
    id: "pickup-point",
    step: "02",
    label: "Pickup Point",
    caption: "Smoothly slowing down right beside your curbside pickup location.",
    image: heroScenePickup,
    position: "64% center",
  },
  {
    id: "welcome-boarding",
    step: "03",
    label: "Welcome",
    caption: "Your driver greets you, handles luggage, and opens the door.",
    image: vizagAirportHero,
    position: "62% center",
  },
  {
    id: "journey-begins",
    step: "04",
    label: "Your Journey",
    caption: "Sit back in comfort as your drive to the coast, city, or hills begins.",
    image: heroSceneJourney,
    position: "62% center",
  },
];

const SERVICES = [
  {
    title: "Vizag Airport Pickups",
    desc: "Pre-arranged curbside rides from Visakhapatnam Airport directly to your hotel, residence, or onward destination.",
    image: vizagAirportHero,
    isPhoto: true,
    ctaLabel: "Book Airport Pickup",
    ctaHref: buildWhatsAppUrl("Hello, I would like to book a Vizag Airport pickup."),
    external: true,
  },
  {
    title: "Car Rentals & Fleet",
    desc: "Well-maintained sedans, SUVs, Tempo Travellers, and coaches suited for solo riders, families, and larger groups.",
    image: innovaCrystaCarwaleImage,
    isPhoto: false,
    ctaLabel: "Explore Our Fleet",
    ctaHref: "/OurCars",
    external: false,
  },
  {
    title: "Hill-Station Tour Packages",
    desc: "Private road trips from Visakhapatnam to Araku Valley, Lambasingi, and Vanajangi with flexible sightseeing pacing.",
    image: arakuLandscape,
    isPhoto: true,
    ctaLabel: "View Tour Packages",
    ctaHref: "#tour-packages",
    scroll: true,
  },
  {
    title: "Temple & City Sightseeing",
    desc: "Comfortable rides covering Visakhapatnam beaches, viewpoints, heritage temples, and Odisha regional circuits.",
    image: vizagTempleImg,
    isPhoto: true,
    ctaLabel: "Explore Sightseeing",
    ctaHref: "/vizag-tour-package",
    external: false,
  },
];

const WHY_CHOOSE_US = [
  {
    title: "Hassle-Free Airport Pickups",
    desc: "Skip long queues and uncertainty on arrival with a ride arranged ahead of your landing in Vizag.",
    icon: FaPlaneArrival,
  },
  {
    title: "Comfortable Travel Experience",
    desc: "Clean, air-conditioned vehicles suited for city transfers, family outings, and scenic hill drives.",
    icon: FaCarSide,
  },
  {
    title: "Professional Driver Service",
    desc: "Courteous local drivers familiar with Visakhapatnam, Eastern Ghats roads, and regional routes.",
    icon: FaUserTie,
  },
  {
    title: "Convenient Booking",
    desc: "Arrange your ride quickly via WhatsApp or a direct phone call without complicated forms.",
    icon: FaComments,
  },
  {
    title: "Reliable Transportation",
    desc: "Consistent pickup coordination for airport transfers, city sightseeing, and outstation plans.",
    icon: FaShieldAlt,
  },
  {
    title: "Customer-Focused Service",
    desc: "Clear communication and flexible itinerary support tailored to your travel schedule.",
    icon: FaHandshake,
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Choose Your Service",
    desc: "Pick airport pickup, a vehicle from our fleet, city sightseeing, or a tour package.",
    icon: FaMapMarkedAlt,
  },
  {
    step: "02",
    title: "Share Your Travel Details",
    desc: "Send your pickup location, date, passenger count, and destination on WhatsApp or call.",
    icon: FaRoute,
  },
  {
    step: "03",
    title: "Confirm Your Booking",
    desc: "Review vehicle availability and fare details directly with our team to lock in your ride.",
    icon: FaCalendarCheck,
  },
  {
    step: "04",
    title: "Enjoy Your Journey",
    desc: "Meet your driver at the agreed pickup point and travel comfortably to your destination.",
    icon: FaCarSide,
  },
];

const TRUST_STANDARDS = [
  {
    title: "Clear Communication Before You Ride",
    desc: "We share vehicle options, itinerary details, and pricing upfront via WhatsApp or phone so you know what to expect.",
  },
  {
    title: "Direct Local Coordination",
    desc: "Speak directly with our Visakhapatnam team instead of automated call centers whenever your travel plans shift.",
  },
  {
    title: "Vehicles Matched to Your Group",
    desc: "From 4-seater sedans to 17-seater Tempo Travellers and 45-seater buses, choose the space your luggage and group need.",
  },
  {
    title: "Dedicated Pickup & Drop Care",
    desc: "Thoughtful pacing for families, senior travelers, and visitors exploring Visakhapatnam and surrounding hills.",
  },
];

const Home = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const pageRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !pageRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".gsap-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#about",
          start: "top 80%",
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const homeStructuredData = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: siteConfig.siteName,
    url: siteConfig.siteUrl,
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
    areaServed: ["Visakhapatnam", "Vizag Airport", "Araku Valley", "Lambasingi", "Vanajangi", "Odisha"],
  };

  return (
    <div ref={pageRef}>
      <SEOHead
        title={meta.home.title}
        description={meta.home.description}
        path={meta.home.path}
        image="/og-share.jpg"
        structuredData={homeStructuredData}
      />

      {/* SECTION 1: Photorealistic 4-Scene Car Rental Story Hero */}
      <CinematicPickupHero
        scenes={HERO_SCENES}
        theme={theme}
        onExplore={() => scrollToSection("our-services")}
      />

      {/* SECTION 2: About Dream Destination Travels */}
      <section className="section-dd" id="about" aria-labelledby="about-heading">
        <div className="container-dd experience-grid">
          <div>
            <span className="eyebrow gsap-reveal">About Dream Destination Travels</span>
            <h2 id="about-heading" className="section-title-dd gsap-reveal" style={{ textAlign: "left" }}>
              Travel Made Simple. Journeys Made Memorable.
            </h2>
            <p className="section-subtitle-dd gsap-reveal" style={{ textAlign: "left", marginBottom: "1rem" }}>
              Based in Visakhapatnam, <strong className="text-accent">Dream Destination Travels</strong> provides dependable car rental, Vizag airport pickup, and private tour transportation services for local residents, families, and visiting travelers.
            </p>
            <p className="section-subtitle-dd gsap-reveal" style={{ textAlign: "left", marginBottom: "1.75rem" }}>
              Our focus is straightforward: clean and comfortable vehicles, courteous drivers, clear communication, and hassle-free travel from the moment you land or step out your door until you reach your destination.
            </p>

            <div className="about-highlights gsap-reveal">
              <span>
                <FaCheckCircle className="text-accent" size={14} aria-hidden="true" />
                Airport Pickups in Visakhapatnam
              </span>
              <span>
                <FaCheckCircle className="text-accent" size={14} aria-hidden="true" />
                City &amp; Outstation Car Rentals
              </span>
              <span>
                <FaCheckCircle className="text-accent" size={14} aria-hidden="true" />
                Araku, Lambasingi, Vanajangi &amp; Odisha Tours
              </span>
            </div>
          </div>

          <div className="collage-3d">
            <TiltCard3D className="collage-card-primary" maxTilt={7}>
              <img
                src={arakuLandscape}
                alt="Scenic valleys of Araku Valley near Visakhapatnam"
                loading="lazy"
                decoding="async"
                width="800"
                height="500"
              />
            </TiltCard3D>
            <TiltCard3D className="collage-card-secondary" maxTilt={7}>
              <img
                src={vizagCity}
                alt="Visakhapatnam coastline and city view"
                loading="lazy"
                decoding="async"
                width="800"
                height="500"
              />
            </TiltCard3D>
          </div>
        </div>
      </section>

      {/* SECTION 3: Our Services */}
      <section className="section-dd section-surface" id="our-services" aria-labelledby="services-heading">
        <div className="container-dd">
          <div className="section-header-dd">
            <span className="eyebrow">Our Services</span>
            <h2 id="services-heading" className="section-title-dd">
              Travel Solutions for Every Journey
            </h2>
            <p className="section-subtitle-dd">
              Practical, comfortable transportation services tailored to Visakhapatnam arrivals, local travel, and regional getaways.
            </p>
          </div>

          <div className="services-grid">
            {SERVICES.map((svc, idx) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
              >
                <TiltCard3D className="service-card-dd" maxTilt={6}>
                  <div className={`service-card-media ${svc.isPhoto ? "" : "is-cutout"}`}>
                    <img
                      src={svc.image}
                      alt={svc.title}
                      loading="lazy"
                      decoding="async"
                      width="560"
                      height="320"
                    />
                  </div>
                  <div className="tour-card-body">
                    <h3>{svc.title}</h3>
                    <p>{svc.desc}</p>
                    {svc.external ? (
                      <a
                        href={svc.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-brand btn-sm-dd"
                        style={{ alignSelf: "flex-start" }}
                      >
                        <FaWhatsapp size={14} aria-hidden="true" />
                        {svc.ctaLabel}
                      </a>
                    ) : svc.scroll ? (
                      <button
                        type="button"
                        className="btn-ghost btn-sm-dd"
                        style={{ alignSelf: "flex-start" }}
                        onClick={() => scrollToSection("tour-packages")}
                      >
                        {svc.ctaLabel}
                        <FaArrowRight size={13} aria-hidden="true" />
                      </button>
                    ) : (
                      <Link to={svc.ctaHref} className="btn-ghost btn-sm-dd" style={{ alignSelf: "flex-start" }}>
                        {svc.ctaLabel}
                        <FaArrowRight size={13} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Why Choose Dream Destination Travels? */}
      <section className="section-dd" id="why-choose-us" aria-labelledby="why-heading">
        <div className="container-dd">
          <div className="section-header-dd">
            <span className="eyebrow">Why Choose Us</span>
            <h2 id="why-heading" className="section-title-dd">
              Why Travel With Us?
            </h2>
            <p className="section-subtitle-dd">
              Thoughtful service built around passenger comfort, clear planning, and dependable rides across Visakhapatnam and beyond.
            </p>
          </div>

          <div className="why-grid">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                >
                  <TiltCard3D className="why-card" maxTilt={5}>
                    <div className="feature-icon-wrap" aria-hidden="true">
                      <Icon />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </TiltCard3D>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: Featured Airport Pickup Experience */}
      <CarRouteAnimation />

      {/* Fleet Preview */}
      <section className="section-dd section-surface" id="fleet-preview" aria-labelledby="fleet-heading">
        <div className="container-dd">
          <div className="section-header-dd">
            <span className="eyebrow">Available Vehicles</span>
            <h2 id="fleet-heading" className="section-title-dd">Our Cars</h2>
            <p className="section-subtitle-dd">
              Select from sedans, family SUVs, Tempo Travellers, and coaches based on your group size and travel plans.
            </p>
          </div>
          <AllCars hideViewMoreCarsBtn={false} hideFilterSection={true} />
        </div>
      </section>

      {/* Curated Tour Packages */}
      <section className="section-dd" id="tour-packages" aria-labelledby="packages-heading">
        <div className="container-dd">
          <div className="section-header-dd">
            <span className="eyebrow">Destinations</span>
            <h2 id="packages-heading" className="section-title-dd">Tour Packages</h2>
            <p className="section-subtitle-dd">
              Private sightseeing and hill-station packages from Visakhapatnam to Araku Valley, Lambasingi, Vanajangi, temples, and Odisha.
            </p>
          </div>

          <div className="tour-grid">
            {travelPlaces.map((place) => (
              <TourCard
                key={place.key}
                image={place.img}
                title={t(place.titleKey)}
                description={t(place.descKey)}
                path={place.path}
                tag={place.tag}
                meta={place.meta}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: How It Works */}
      <section className="section-dd section-surface" id="how-it-works" aria-labelledby="how-heading">
        <div className="container-dd">
          <div className="section-header-dd">
            <span className="eyebrow">Simple Booking</span>
            <h2 id="how-heading" className="section-title-dd">
              Your Ride in Just a Few Simple Steps
            </h2>
            <p className="section-subtitle-dd">
              No complicated booking flows — arrange your ride directly with our team in minutes.
            </p>
          </div>

          <div className="how-steps-grid">
            {HOW_IT_WORKS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <TiltCard3D className="how-step-card" maxTilt={5}>
                    <div className="pickup-step-top">
                      <span className="pickup-step-icon" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      <span className="pickup-step-num">{item.step}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </TiltCard3D>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: Customer Trust (Authentic Service Standards — No Fake Reviews) */}
      <section className="section-dd" id="customer-trust" aria-labelledby="trust-heading">
        <div className="container-dd">
          <div className="section-header-dd">
            <span className="eyebrow">Our Commitment</span>
            <h2 id="trust-heading" className="section-title-dd">
              Every Journey Deserves a Better Experience.
            </h2>
            <p className="section-subtitle-dd">
              We earn traveler trust through straightforward communication, well-kept vehicles, and attentive service on every trip.
            </p>
          </div>

          <div className="trust-grid">
            {TRUST_STANDARDS.map((item, idx) => (
              <motion.div
                key={item.title}
                className="trust-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <FaCheckCircle className="text-accent" size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: "0.2rem" }} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: Final Call to Action */}
      <section className="section-dd" id="final-cta" style={{ paddingTop: "1rem", paddingBottom: "5.5rem" }}>
        <div className="container-dd">
          <div className="final-cta-card">
            <span className="eyebrow">Plan Your Ride</span>
            <h2>Ready for Your Next Journey?</h2>
            <p>
              Let Dream Destination Travels take care of your travel needs. Get in touch and plan your next ride.
            </p>
            <div className="final-cta-actions">
              <a
                href={buildWhatsAppUrl("Hello! I would like to book my next ride with Dream Destination Travels.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand"
              >
                <FaWhatsapp size={19} aria-hidden="true" />
                Book Your Ride
              </a>
              <Link to="/Contact" className="btn-ghost">
                <FaPhoneAlt size={14} aria-hidden="true" />
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
