import React from "react";
import PackageDetailTemplate from "../Components/PackageDetailTemplate";
import { packages } from "../utils/packageData";
import { meta } from "../utils/metaData";

const LambasingiPackage = () => (
  <PackageDetailTemplate pkg={packages.lambasingi} seo={meta.lambasingi} />
);

export default LambasingiPackage;
