import { useEffect, useState } from "react";
import { getMaterialsByProduct, associateMaterial } from "../services/associationService";
import { getProducts } from "../services/productService";
import { getRawMaterials } from "../services/rawMaterialService";

const Associations = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [materials, setMaterials] = useState<any[]>([]);
  const [associations, setAssociations] = useState<any[]>([]);

  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<number | null>(null);
  const [requiredQuantity, setRequiredQuantity] = useState<number>(0);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    const productsData = await getProducts();
    const materialsData = await getRawMaterials();
    setProducts(productsData);
    setMaterials(materialsData);
  };

  const loadAssociations = async (productId: number) => {
    const data = await getMaterialsByProduct(productId);
    setAssociations(data);
  };

  const handleAssociate = async () => {
    if (!selectedProduct || !selectedMaterial) return;

    await associateMaterial(selectedProduct, selectedMaterial, requiredQuantity);

    await loadAssociations(selectedProduct);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Material Associations</h1>
          <p>Link raw materials to products</p>
        </div>
      </div>

      <div className="page-card small-card">
        <div className="form-group">
          <label>Product</label>
          <select
            onChange={(e) => {
              const id = Number(e.target.value);
              setSelectedProduct(id);
              loadAssociations(id);
            }}
          >
            <option>Select a product</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Raw Material</label>
          <select onChange={(e) => setSelectedMaterial(Number(e.target.value))}>
            <option>Select a material</option>
            {materials.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Required Quantity</label>
          <input
            type="number"
            value={requiredQuantity}
            onChange={(e) => setRequiredQuantity(Number(e.target.value))}
          />
        </div>

        <button className="primary-btn" onClick={handleAssociate}>
          Associate Material
        </button>
      </div>

      {selectedProduct && (
        <div style={{ marginTop: "2rem" }}>
          <h3>Associated Materials</h3>

          {associations.length === 0 ? (
            <p>No materials associated yet.</p>
          ) : (
            <table className="table">
              <thead>
  <tr>
    <th>Material</th>
    <th>Required</th>
    <th>Stock</th>
    <th>Max Production</th>
  </tr>
</thead>
<tbody>
  {associations.map((item) => {
    const maxProduction = Math.floor(
      item.stockQuantity / item.requiredQuantity
    );

    return (
      <tr key={item.id}>
        <td>{item.rawMaterialName}</td>
        <td>{item.requiredQuantity}</td>
        <td>{item.stockQuantity}</td>
        <td>{maxProduction}</td>
      </tr>
    );
  })}
</tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

export default Associations;