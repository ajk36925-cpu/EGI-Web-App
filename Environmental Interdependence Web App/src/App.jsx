import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ClimateConnections from "./pages/ClimateConnections";
import OceansPlastics from "./pages/OceansPlastics";
import BiodiversitySupplyChains from "./pages/BiodiversitySupplyChains";
import FoodWaterSystems from "./pages/FoodWaterSystems";
import EnergyAirQuality from "./pages/EnergyAirQuality";
import CaseStudies from "./pages/CaseStudies";
import TakeAction from "./pages/TakeAction";

export default function App(){
  return (
    <>
      <NavBar />
      <main className="py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/climate-connections" element={<ClimateConnections />} />
          <Route path="/oceans-plastics" element={<OceansPlastics />} />
          <Route path="/biodiversity-supplychains" element={<BiodiversitySupplyChains />} />
          <Route path="/food-water-systems" element={<FoodWaterSystems />} />
          <Route path="/energy-air-quality" element={<EnergyAirQuality />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/take-action" element={<TakeAction />} />
          <Route path="*" element={
            <div className="container">
              <div className="card-soft p-5 reveal">
                <h1 className="h3 fw-bold">Page not found</h1>
                <p className="mb-0">Use the navigation to return to a page.</p>
              </div>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
