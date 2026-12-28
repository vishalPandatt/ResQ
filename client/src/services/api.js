
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically attach JWT to authenticated requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("resq_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const getDisasters = async (page = 1, filters = {}) => {
  const response = await api.get("/disasters", {
    params: {
      page,
      limit: 10,
      ...filters,
    },
  });

  return response.data;
};

export default api;
