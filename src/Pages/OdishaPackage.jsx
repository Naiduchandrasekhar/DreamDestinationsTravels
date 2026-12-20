import React from "react";
import PackageDetailTemplate from "../Components/PackageDetailTemplate";
import { packages } from "../utils/packageData";
import { meta } from "../utils/metaData";

const OdishaPackage = () => <PackageDetailTemplate pkg={packages.odisha} seo={meta.odisha} />;

export default OdishaPackage;
