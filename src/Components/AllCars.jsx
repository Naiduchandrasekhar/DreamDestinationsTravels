import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaUsers, FaSuitcase, FaWhatsapp, FaRoad, FaFilter, FaTimes, FaCheckCircle } from "react-icons/fa";
import { allCars, filterGroups } from "../utils/carData";
import { buildWhatsAppUrl } from "../utils/siteConfig";
import TiltCard3D from "./ui/TiltCard3D";

const EMPTY_FILTERS = {
  brand: [],
  category: [],
  seats: [],
  price: [],
};

const FilterControls = ({ idPrefix, filterData, onToggle, onClear, activeCount }) => (
  <>
    <div className="filter-panel-title">
      <span>Filter Fleet</span>
      {activeCount > 0 && (
        <button
          type="button"
          onClick={onClear}
          style={{
            background: "transparent",
            border: "none",
            color: "var(--accent-bright)",
            fontSize: "0.78rem",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Clear ({activeCount})
        </button>
      )}
    </div>

    {filterGroups.map((group) => (
      <div className="filter-group" key={group.name}>
        <span className="filter-group-label">{group.label}</span>
        <div className="filter-options-grid" role="group" aria-label={`Filter by ${group.label}`}>
          {group.options.map((option) => {
            const checked = filterData[group.name].includes(option);
            const inputId = `${idPrefix}-${group.name}-${option.replace(/\s+/g, "-")}`;
            return (
              <label key={inputId} htmlFor={inputId} className={`filter-chip ${checked ? "checked" : ""}`}>
                <input
                  id={inputId}
                  type="checkbox"
                  className="sr-only"
                  checked={checked}
                  onChange={() => onToggle(group.name, option)}
                />
                {group.format ? group.format(option) : option}
              </label>
            );
          })}
        </div>
      </div>
    ))}
  </>
);

const AllCars = ({ hideViewMoreCarsBtn = false, hideFilterSection = false }) => {
  const [filterData, setFilterData] = useState(EMPTY_FILTERS);
  const [selectedCar, setSelectedCar] = useState(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const toggleFilter = (group, value) => {
    setFilterData((prev) => {
      const current = prev[group];
      const exists = current.includes(value);
      return {
        ...prev,
        [group]: exists ? current.filter((v) => v !== value) : [...current, value],
      };
    });
  };

  const clearFilters = () => setFilterData(EMPTY_FILTERS);

  const activeFilterCount =
    filterData.brand.length +
    filterData.category.length +
    filterData.seats.length +
    filterData.price.length;

  const filteredCars = useMemo(() => {
    return allCars.filter((car) => {
      const matchBrand = filterData.brand.length === 0 || filterData.brand.includes(car.brand);
      const matchCategory = filterData.category.length === 0 || filterData.category.includes(car.category);
      const matchSeats = filterData.seats.length === 0 || filterData.seats.includes(String(car.seats));
      const matchPrice =
        filterData.price.length === 0 || filterData.price.some((maxP) => car.price <= Number(maxP));
      return matchBrand && matchCategory && matchSeats && matchPrice;
    });
  }, [filterData]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedCar(null);
        setMobileFilterOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div>
      {!hideFilterSection && (
        <div className="mobile-filter-trigger">
          <button
            type="button"
            className="btn-ghost btn-sm-dd"
            onClick={() => setMobileFilterOpen(true)}
            aria-expanded={mobileFilterOpen}
          >
            <FaFilter size={13} aria-hidden="true" />
            Filter Vehicles {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
          </button>
        </div>
      )}

      <div className={`fleet-layout ${hideFilterSection ? "no-filter" : ""}`}>
        <div>
          {filteredCars.length === 0 ? (
            <div className="glass-panel" style={{ padding: "3rem 1.5rem", textAlign: "center" }}>
              <h3 style={{ marginBottom: "0.5rem" }}>No vehicles match those filters</h3>
              <p className="text-muted-dd" style={{ marginBottom: "1.25rem" }}>
                Try clearing one or more filter options to see our full fleet.
              </p>
              <button type="button" className="btn-brand btn-sm-dd" onClick={clearFilters}>
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="fleet-grid">
              {filteredCars.map((car, index) => (
                <motion.div
                  key={car.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
                  viewport={{ once: true, margin: "-40px" }}
                >
                  <TiltCard3D className="car-card-dd" maxTilt={7}>
                    <div className="car-card-media">
                      <span className="car-category-pill">{car.category}</span>
                      <span className="car-price-pill">₹{car.price.toLocaleString("en-IN")}/day</span>
                      <img
                        src={car.image}
                        alt={`${car.brand} ${car.model}`}
                        loading="lazy"
                        decoding="async"
                        width="400"
                        height="240"
                      />
                    </div>
                    <div className="car-card-body">
                      <h3 className="car-card-title">
                        {car.brand} {car.model}
                      </h3>
                      <div className="car-specs-row">
                        <span className="car-spec-item">
                          <FaUsers size={13} aria-hidden="true" />
                          {car.seats} Seats
                        </span>
                        <span className="car-spec-item">
                          <FaSuitcase size={12} aria-hidden="true" />
                          {car.luggage} Bags
                        </span>
                        <span className="car-spec-item">
                          <FaRoad size={13} aria-hidden="true" />
                          {car.baseFare}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="btn-brand btn-sm-dd"
                        style={{ width: "100%", marginTop: "auto" }}
                        onClick={() => setSelectedCar(car)}
                      >
                        View Details &amp; Book
                      </button>
                    </div>
                  </TiltCard3D>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {!hideFilterSection && (
          <aside className="filter-panel filter-desktop" aria-label="Vehicle filters">
            <FilterControls
              idPrefix="desktop"
              filterData={filterData}
              onToggle={toggleFilter}
              onClear={clearFilters}
              activeCount={activeFilterCount}
            />
          </aside>
        )}
      </div>

      {!hideViewMoreCarsBtn && (
        <div style={{ display: "flex", justifyContent: "center", marginTop: "2.5rem" }}>
          <Link to="/OurCars" className="btn-brand">
            Explore Full Fleet
          </Link>
        </div>
      )}

      {/* Accessible React Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <motion.div
            className="dd-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileFilterOpen(false)}
          >
            <motion.div
              className="dd-modal"
              role="dialog"
              aria-modal="true"
              aria-label="Filter vehicles"
              style={{ maxWidth: "460px" }}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="dd-modal-header">
                <h2 style={{ fontSize: "1.2rem", margin: 0 }}>Filter Vehicles</h2>
                <button
                  type="button"
                  className="dd-close-btn"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close filters"
                >
                  <FaTimes size={16} />
                </button>
              </div>
              <div style={{ padding: "1.5rem" }}>
                <FilterControls
                  idPrefix="mobile"
                  filterData={filterData}
                  onToggle={toggleFilter}
                  onClear={clearFilters}
                  activeCount={activeFilterCount}
                />
                <button
                  type="button"
                  className="btn-brand btn-sm-dd"
                  style={{ width: "100%", marginTop: "0.5rem" }}
                  onClick={() => setMobileFilterOpen(false)}
                >
                  Show {filteredCars.length} Vehicle{filteredCars.length === 1 ? "" : "s"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Accessible React Vehicle Detail Modal */}
      <AnimatePresence>
        {selectedCar && (
          <motion.div
            className="dd-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCar(null)}
          >
            <motion.div
              className="dd-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="vehicle-modal-title"
              initial={{ scale: 0.94, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="dd-modal-header">
                <div>
                  <span className="eyebrow" style={{ marginBottom: "0.35rem" }}>{selectedCar.category}</span>
                  <h2 id="vehicle-modal-title" style={{ fontSize: "1.45rem", margin: 0 }}>
                    {selectedCar.brand} {selectedCar.model}
                  </h2>
                </div>
                <button
                  type="button"
                  className="dd-close-btn"
                  onClick={() => setSelectedCar(null)}
                  aria-label="Close vehicle details"
                >
                  <FaTimes size={16} />
                </button>
              </div>

              <div className="dd-modal-body">
                <div className="dd-modal-img-wrap">
                  <img
                    src={selectedCar.image}
                    alt={`${selectedCar.brand} ${selectedCar.model}`}
                    width="480"
                    height="280"
                  />
                </div>
                <div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.7rem", marginBottom: "1.2rem" }}>
                    <div className="glass-panel" style={{ padding: "0.7rem 0.9rem" }}>
                      <small className="text-muted-dd" style={{ display: "block" }}>Starting Rate</small>
                      <strong className="text-accent">₹{selectedCar.price.toLocaleString("en-IN")}/day</strong>
                    </div>
                    <div className="glass-panel" style={{ padding: "0.7rem 0.9rem" }}>
                      <small className="text-muted-dd" style={{ display: "block" }}>Base Fare</small>
                      <strong>{selectedCar.baseFare}</strong>
                    </div>
                    <div className="glass-panel" style={{ padding: "0.7rem 0.9rem" }}>
                      <small className="text-muted-dd" style={{ display: "block" }}>Seating</small>
                      <strong>{selectedCar.seats} Passengers</strong>
                    </div>
                    <div className="glass-panel" style={{ padding: "0.7rem 0.9rem" }}>
                      <small className="text-muted-dd" style={{ display: "block" }}>Luggage</small>
                      <strong>{selectedCar.luggage} Bags</strong>
                    </div>
                  </div>
                  <ul className="package-list" style={{ marginBottom: "0.9rem" }}>
                    {selectedCar.highlights.map((item) => (
                      <li key={item}>
                        <FaCheckCircle size={13} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-muted-dd" style={{ fontSize: "0.8rem", margin: 0 }}>
                    * Excluding toll &amp; parking charges. Minimum 300 km/day applies for outstation trips.
                  </p>
                </div>
              </div>

              <div className="dd-modal-footer">
                <button type="button" className="btn-ghost btn-sm-dd" onClick={() => setSelectedCar(null)}>
                  Close
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello! I would like to book the ${selectedCar.brand} ${selectedCar.model} (₹${selectedCar.price.toLocaleString("en-IN")}/day).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand btn-sm-dd"
                >
                  <FaWhatsapp size={16} aria-hidden="true" />
                  Book on WhatsApp
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AllCars;
