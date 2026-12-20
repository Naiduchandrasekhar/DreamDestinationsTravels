import React from "react";
import PackageDetailTemplate from "../Components/PackageDetailTemplate";
import { packages } from "../utils/packageData";
import { meta } from "../utils/metaData";

const TemplePackage = () => <PackageDetailTemplate pkg={packages.temple} seo={meta.temple} />;

export default TemplePackage;
