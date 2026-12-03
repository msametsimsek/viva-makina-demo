import { lazy } from "react";
import { Route, Routes, Navigate } from "react-router";
import SiteLayout from "../layouts/SiteLayout";
import Home from "../pages/HomePage";
const About = lazy(() => import("../pages/AboutPage"));
const Services = lazy(() => import("../pages/ServicesPage"));
const ServiceDetails = lazy(() => import("../pages/ServiceDetailsPage"));

const Contact = lazy(() => import("../pages/ContactPage"));
const NotFound = lazy(() => import("../pages/NotFoundPage"));
const legacy: Record<string, string> = {
  "index.html": "/",
  "about.html": "/about",
  "service.html": "/services",
  "contact.html": "/contact",
  "404.html": "/404",
};
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:id" element={<ServiceDetails />} />
        <Route path="contact" element={<Contact />} />
        {Object.entries(legacy).map(([path, to]) => (
          <Route
            key={path}
            path={path}
            element={<Navigate replace to={to} />}
          />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
