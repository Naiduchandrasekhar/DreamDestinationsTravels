import React from "react";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import SEOHead from "../Components/SEOHead";
import { meta } from "../utils/metaData";

const NotFound = () => {
  return (
    <section
      className="section-dd page-offset"
      style={{ display: "flex", alignItems: "center", minHeight: "72vh", textAlign: "center" }}
    >
      <SEOHead title={meta.notFound.title} description={meta.notFound.description} path="/404" />
      <div className="container-dd">
        <span className="eyebrow">404 Error</span>
        <h1 className="section-title-dd" style={{ fontSize: "clamp(3rem, 8vw, 5.5rem)" }}>
          Route Not Found
        </h1>
        <p className="section-subtitle-dd" style={{ margin: "0 auto 2rem" }}>
          Looks like this road does not exist yet. Head back home to explore our fleet and curated tour packages.
        </p>
        <Link to="/" className="btn-brand">
          <FaHome aria-hidden="true" />
          Back to Home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
