import axios from "axios";
import type { Ingredient } from "../types/Ingredient";

const apiUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

export const getIngredients = async (): Promise<Ingredient[]> => {
  const response = await axios.get<Ingredient[]>(`${apiUrl}/ingredients`);
  return response.data;
};
