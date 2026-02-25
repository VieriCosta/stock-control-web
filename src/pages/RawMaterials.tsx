import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getRawMaterials,
  createRawMaterial,
  deleteRawMaterial,
} from "../services/rawMaterialService";

export default function RawMaterials() {
  const [materials, setMaterials] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    code: "",
    name: "",
    stockQuantity: 0,
  });

  const fetchData = async () => {
    try {
      const data = await getRawMaterials();
      setMaterials(data);
    } catch {
      toast.error("Failed to load materials");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = async () => {
    try {
      await createRawMaterial(form);
      toast.success("Material created");
      setShowModal(false);
      fetchData();
    } catch {
      toast.error("Error creating material");
    }
  };

  const handleDelete = async (id: number) => {
    await deleteRawMaterial(id);
    fetchData();
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Raw Materials</h1>
          <p>Manage your raw material inventory</p>
        </div>

        <button className="primary-btn" onClick={() => setShowModal(true)}>
          + New Material
        </button>
      </div>

      <div className="page-card">
        <table className="table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Stock</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {materials.map((m) => (
              <tr key={m.id}>
                <td>{m.code}</td>
                <td>{m.name}</td>
                <td>{m.stockQuantity}</td>
                <td>
                  <button
                    className="danger-btn"
                    onClick={() => handleDelete(m.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>New Raw Material</h2>

            <input
              placeholder="Code"
              onChange={(e) =>
                setForm({ ...form, code: e.target.value })
              }
            />
            <input
              placeholder="Name"
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />
            <input
              type="number"
              placeholder="Stock"
              onChange={(e) =>
                setForm({
                  ...form,
                  stockQuantity: Number(e.target.value),
                })
              }
            />

            <div className="modal-actions">
              <button onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button className="primary-btn" onClick={handleCreate}>
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}