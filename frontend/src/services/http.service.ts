import axios from "axios";

// Create axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api", // Default to localhost if not set
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 5000, // optional: timeout in ms
});

api.interceptors.request.use(
  (config) => {
    // Optional: modify config before request is sent

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
