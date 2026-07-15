import axiosInstance from "../api/axiosConfig";

const BASE = "/departments";

export const getAllDepartments = () => axiosInstance.get(BASE);
export const getDepartmentById = (id) => axiosInstance.get(`${BASE}/${id}`);
export const createDepartment = (data) => axiosInstance.post(BASE, data);
export const updateDepartment = (id, data) => axiosInstance.put(`${BASE}/${id}`, data);
export const deleteDepartment = (id) => axiosInstance.delete(`${BASE}/${id}`);
