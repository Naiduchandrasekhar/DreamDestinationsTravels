import React from "react";
import PackageDetailTemplate from "../Components/PackageDetailTemplate";
import { packages } from "../utils/packageData";
import { meta } from "../utils/metaData";

const VizagTourPackage = () => (
  <PackageDetailTemplate pkg={packages.vizagTour} seo={meta.vizagTour} />
);

export default VizagTourPackage;
