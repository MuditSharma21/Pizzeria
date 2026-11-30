import axios from "axios";

const apiUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000"

export const getPizzas = async () => {
    const response = await axios.get(`${apiUrl}/pizzas`)
    return response.data
}