import axios from "axios";

// Create a reusable axios instance
const API = axios.create({
  baseURL: "http://localhost:8080",
});

// Automatically attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // read token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`; // attach token
  }
  return config;
});

// Export this axios instance
export default API;


