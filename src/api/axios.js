import axios from "axios";

// const API = axios.create({
//   baseURL: import.meta.env.VITE_API_URL
//     ? `${import.meta.env.VITE_API_URL}/api`
//     : "http://localhost:5000/api",
// });

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL}/api`
    : "https://hotelb-tx6e.onrender.com/api",
});

// Add token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("raynott_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  config.headers["Content-Type"] = config.headers["Content-Type"] || "application/json";
  return config;
});

// Auto logout if token expires
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("raynott_token");
      localStorage.removeItem("raynott_user");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default API;
