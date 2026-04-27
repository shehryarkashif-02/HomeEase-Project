// src/services/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
  timeout: 10000,
});

// (Optional) intercept responses to handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.status === 401) {
      // optionally handle token expired logic here (e.g., redirect to login)
    }
    return Promise.reject(err);
  }
);

export default api;
