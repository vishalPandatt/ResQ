
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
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
