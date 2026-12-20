
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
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
