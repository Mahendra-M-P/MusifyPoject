import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:7090/api",
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("musify_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;