import React from "react";
import PackageDetailTemplate from "../Components/PackageDetailTemplate";
import { packages } from "../utils/packageData";
import { meta } from "../utils/metaData";

const ArakuPackage = () => <PackageDetailTemplate pkg={packages.araku} seo={meta.araku} />;

export default ArakuPackage;
