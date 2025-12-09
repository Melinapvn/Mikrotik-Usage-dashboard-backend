import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

// افزودن هدر Authorization به همه درخواست‌ها
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access"); // توکن JWT ذخیره شده بعد از login

  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }

  return config;
});

export default api;