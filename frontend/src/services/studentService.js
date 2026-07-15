import axiosInstance from "../api/axiosConfig";

const BASE = "/students";

export const getAllStudents = () => axiosInstance.get(BASE);
export const getStudentById = (id) => axiosInstance.get(`${BASE}/${id}`);
export const createStudent = (data) => axiosInstance.post(BASE, data);
export const updateStudent = (id, data) => axiosInstance.put(`${BASE}/${id}`, data);
export const deleteStudent = (id) => axiosInstance.delete(`${BASE}/${id}`);
export const searchStudents = (params) => axiosInstance.get(`${BASE}/search`, { params });
