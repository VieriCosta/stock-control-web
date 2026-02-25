import { api } from "./api";

export interface Product {
  id?: number;
  code: string;
  name: string;
  price: number;
}

export const getProducts = async (): Promise<Product[]> => {
  const response = await api.get("/products");
  return response.data;
};

export const createProduct = async (product: Product) => {
  return api.post("/products", product);
};

export const deleteProduct = async (id: number) => {
  return api.delete(`/products/${id}`);
};