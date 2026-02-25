import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import { getRawMaterials } from "../services/rawMaterialService";
import { getProductionPlan } from "../services/productionService";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalMaterials, setTotalMaterials] = useState(0);
  const [revenue, setRevenue] = useState(0);

  const loadDashboard = async () => {
    try {
      const products = await getProducts();
      const materials = await getRawMaterials();

      setTotalProducts(products.length);
      setTotalMaterials(materials.length);

      const plan = await getProductionPlan();
      setRevenue(plan.totalRevenue || 0);
    } catch (error) {
      console.error("Failed to load dashboard", error);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Overview of your stock control system</p>
        </div>

        <button className="primary-btn" onClick={loadDashboard}>
          🔄 Refresh
        </button>
      </div>

      <div className="page-card">
        <div className="stats-grid">
          <StatCard title="Total Products" value={totalProducts} />
          <StatCard title="Raw Materials" value={totalMaterials} />
          <StatCard
            title="Est. Revenue"
            value={`$${revenue.toFixed(2)}`}
          />
        </div>

        <div style={{ marginTop: "2rem" }}>
          <button
            className="primary-btn"
            onClick={() => window.location.href = "/production-plan"}
          >
            ▶ Simulate Production Plan
          </button>
        </div>
      </div>
    </div>
  );
}