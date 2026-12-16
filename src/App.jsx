import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./Components/layout/Layout";
import Loader from "./Components/Loader";

const Home = lazy(() => import("./pages/Home/Home"));
const Units = lazy(() => import("./pages/Units/Units"));
const Zones = lazy(() => import("./pages/Zones/Zones"));
const Developers = lazy(() => import("./pages/Developers/Developers"));
const DevelopersProjects = lazy(() => import("./pages/Developers/DevelopersProjects"));
const ContactUs = lazy(() => import("./pages/ContactUs/ContactUs"));
const UnitDetails = lazy(() => import("./pages/Units/UnitDetails"));
const ZonesProjects = lazy(() => import("./pages/Zones/zonesProjects"));
const ZoneProjectsDetails = lazy(() => import("./pages/Zones/ZoneProjectsDetails"));
const DeveloperProjectDetails = lazy(() => import("./pages/Developers/DeveloperProjectDetails"));

const page = (element) => (
  <Suspense
    fallback={
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader />
      </div>
    }
  >
    {element}
  </Suspense>
);

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
      <h1 className="font-playfair text-3xl text-[#8E1616]">Page not found</h1>
      <a href="/" className="font-lato text-sm text-[#8E1616] underline">
        Back to home
      </a>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={page(<Home />)} />
        <Route path="units" element={page(<Units />)} />
        <Route path="units/:id" element={page(<UnitDetails />)} />
        <Route path="zones" element={page(<Zones />)} />
        <Route path="zones/projects" element={page(<ZonesProjects />)} />
        <Route path="zones/projects/:id" element={page(<ZoneProjectsDetails />)} />
        <Route path="developers" element={page(<Developers />)} />
        <Route path="developers/:slug" element={page(<DevelopersProjects />)} />
        <Route path="developers/:slug/:projectId" element={page(<DeveloperProjectDetails />)} />
        <Route path="contact-us" element={page(<ContactUs />)} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;