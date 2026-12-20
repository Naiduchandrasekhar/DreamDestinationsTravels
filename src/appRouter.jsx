import React, { lazy, Suspense } from "react";
import { createBrowserRouter, Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import WhatsAppWidget from "./Components/WhatsAppWidget";
import LoaderContainer from "./Components/LoaderContainer";
import ScrollManager from "./Components/ScrollManager";

const Home = lazy(() => import("./Pages/Home"));
const Contact = lazy(() => import("./Pages/Contact"));
const OurCars = lazy(() => import("./Pages/OurCars"));
const ArakuPackage = lazy(() => import("./Pages/ArakuPackage"));
const LambasingiPackage = lazy(() => import("./Pages/LambasingiPackage"));
const VanajangiPackage = lazy(() => import("./Pages/VanajangiPackage"));
const TemplePackage = lazy(() => import("./Pages/TemplePackage"));
const VizagTourPackage = lazy(() => import("./Pages/VizagTourPackage"));
const OdishaPackage = lazy(() => import("./Pages/OdishaPackage"));
const NotFound = lazy(() => import("./Pages/NotFound"));

const RouteFallback = () => (
  <div className="page-offset" style={{ minHeight: "70vh" }}>
    <LoaderContainer />
  </div>
);

const PageTransition = () => {
  const location = useLocation();

  return (
    <main id="main-content" className="page-content">
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.32, ease: "easeOut" }}
        >
          <Suspense fallback={<RouteFallback />}>
            <Outlet />
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </main>
  );
};

const AppLayout = () => (
  <div className="app-shell">
    <ScrollManager />
    <Navbar />
    <PageTransition />
    <Footer />
    <WhatsAppWidget />
  </div>
);

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "Contact", element: <Contact /> },
      { path: "OurCars", element: <OurCars /> },
      { path: "araku-package", element: <ArakuPackage /> },
      { path: "lambasingi-package", element: <LambasingiPackage /> },
      { path: "vanajangi-package", element: <VanajangiPackage /> },
      { path: "temple-package", element: <TemplePackage /> },
      { path: "vizag-tour-package", element: <VizagTourPackage /> },
      { path: "odisha-package", element: <OdishaPackage /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default appRouter;
