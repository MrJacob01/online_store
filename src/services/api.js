import axios from "axios";

const API_BASE_URL = "http://localhost:8000"; // adjust port if needed (e.g., http://localhost:8000)

export const getProducts = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/products`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};


export const CategoryService = {
  getAll: async () => {
    const response = await axios.get(`${API_BASE_URL}/categories`);
    return response.data;
  },
};