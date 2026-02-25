import { useState } from "react";

type ProductionItem = {
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalValue: number;
};

type ProductionPlanResponse = {
  items: ProductionItem[];
  totalRevenue: number;
};

export default function ProductionPlan() {
  const [plan, setPlan] = useState<ProductionPlanResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const loadPlan = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:8080/production-plan"
      );

      const data: ProductionPlanResponse = await response.json();

      console.log("Backend response:", data);

      setPlan(data);
    } catch (error) {
      console.error("Error loading production plan:", error);
      setPlan(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Production Plan</h1>
          <p>View the calculated production plan and estimated revenue</p>
        </div>
        <button className="primary-btn" onClick={loadPlan}>
          {loading ? "Loading..." : "Load Plan"}
        </button>
      </div>

      <div className="page-card">
        {!plan ? (
          <p>Click "Load Plan" to fetch the production plan from the server.</p>
        ) : (
          <>
            <table className="table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Unit Price</th>
                  <th>Total Value</th>
                </tr>
              </thead>
              <tbody>
                {plan.items.map((item) => (
                  <tr key={item.productId}>
                    <td>{item.productName}</td>
                    <td>{item.quantity}</td>
                    <td>${item.unitPrice.toFixed(2)}</td>
                    <td>${item.totalValue.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: "2rem", fontWeight: 600 }}>
              Total Estimated Revenue: $
              {plan.totalRevenue.toFixed(2)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}