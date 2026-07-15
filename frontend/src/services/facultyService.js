import axiosInstance from "../api/axiosConfig";

const BASE = "/faculty";

export const getAllFaculty = () => axiosInstance.get(BASE);
export const getFacultyById = (id) => axiosInstance.get(`${BASE}/${id}`);
export const createFaculty = (data) => axiosInstance.post(BASE, data);
export const updateFaculty = (id, data) => axiosInstance.put(`${BASE}/${id}`, data);
export const deleteFaculty = (id) => axiosInstance.delete(`${BASE}/${id}`);
export const getFacultyByDepartment = (departmentId) =>
  axiosInstance.get(`${BASE}/department/${departmentId}`);
