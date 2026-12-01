import axios from "axios";
import type { Pizza } from "../types/Pizza";

const apiUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

export const getPizzas = async (): Promise<Pizza[]> => {
    const response = await axios.get<Pizza[]>(`${apiUrl}/pizzas`);
    return response.data;
};