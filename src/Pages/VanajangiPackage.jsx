import React from "react";
import PackageDetailTemplate from "../Components/PackageDetailTemplate";
import { packages } from "../utils/packageData";
import { meta } from "../utils/metaData";

const VanajangiPackage = () => (
  <PackageDetailTemplate pkg={packages.vanajangi} seo={meta.vanajangi} />
);

export default VanajangiPackage;
