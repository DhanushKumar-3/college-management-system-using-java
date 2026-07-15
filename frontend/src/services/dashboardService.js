import axiosInstance from "../api/axiosConfig";

export const getDashboardSummary = () => axiosInstance.get("/dashboard/summary");
