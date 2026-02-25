import { api } from "./api";

export const getMaterialsByProduct = async (productId: number) => {
  const response = await api.get(`/products/${productId}/materials`);
  return response.data;
};

export const associateMaterial = async (
  productId: number,
  rawMaterialId: number,
  requiredQuantity: number
) => {
  await api.post(`/products/${productId}/materials`, {
    rawMaterialId,
    requiredQuantity,
  });
};