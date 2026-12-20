import React, { useEffect } from "react";
import AllCars from "../Components/AllCars";
import SEOHead from "../Components/SEOHead";
import { meta } from "../utils/metaData";

const OurCars = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <section className="section-dd page-offset">
      <SEOHead
        title={meta.ourCars.title}
        description={meta.ourCars.description}
        path={meta.ourCars.path}
        image="/og-share.jpg"
      />
      <div className="container-dd">
        <div className="section-header-dd">
          <span className="eyebrow">Chauffeur-Driven Vehicles</span>
          <h1 className="section-title-dd">Our Fleet</h1>
          <p className="section-subtitle-dd">
            Filter by brand, category, seating capacity, or day rate to find the right ride for your airport pickup or outstation journey.
          </p>
        </div>
        <AllCars hideViewMoreCarsBtn={true} hideFilterSection={false} />
      </div>
    </section>
  );
};

export default OurCars;
