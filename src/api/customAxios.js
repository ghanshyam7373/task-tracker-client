import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080", // backend URL
});

// Add JWT automatically to all requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("jwt");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  console.log({ config, token });
  return config;
});

export default api;
