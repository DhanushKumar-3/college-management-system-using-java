import axiosInstance from "../api/axiosConfig";

export const login = (username, password) =>
  axiosInstance.post("/auth/login", { username, password });

export const register = (data) => axiosInstance.post("/auth/register", data);
