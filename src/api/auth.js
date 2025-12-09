import axiosInstance from "./axios";

export const login = async (username, password) => {
  try {
    const response = await axiosInstance.post("api/token/", {
      username,
      password,
    });

    const access = response.data.access;
    const refresh = response.data.refresh;

    // ذخیره هر دو توکن
    localStorage.setItem("access", access);
    localStorage.setItem("refresh", refresh);

    // ست کردن اتوماتیک روی axios
    axiosInstance.defaults.headers.Authorization = `Bearer ${access}`;

    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.detail || "Login failed",
    };
  }
};

export const logout = () => {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
  window.location.href = "/login";
};