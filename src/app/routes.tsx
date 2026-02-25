import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import Products from "../pages/Products";
import RawMaterials from "../pages/RawMaterials";
import Associations from "../pages/Associations";
import ProductionPlan from "../pages/ProductionPlan";
import AppLayout from "./AppLayout";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/raw-materials" element={<RawMaterials />} />
          <Route path="/associations" element={<Associations />} />
          <Route path="/production-plan" element={<ProductionPlan />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}