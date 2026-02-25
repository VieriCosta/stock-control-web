import { api } from "./api";

export const getRawMaterials = async () => {
  const response = await api.get("/raw-materials");
  return response.data;
};

export const createRawMaterial = async (data: {
  code: string;
  name: string;
  stockQuantity: number;
}) => {
  const response = await api.post("/raw-materials", data);
  return response.data;
};

export const deleteRawMaterial = async (id: number) => {
  await api.delete(`/raw-materials/${id}`);
};