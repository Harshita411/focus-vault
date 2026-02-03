import axios from "axios";

// Create a dedicated instance for API calls
const api = axios.create({
  baseURL: "/api", // This uses the proxy we set up in vite.config.js
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor: Attaches the Token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export default api;
