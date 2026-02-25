import { api } from "./api";

export const getProductionPlan = async () => {
  const response = await api.get("/production-plan");
  return response.data;
};