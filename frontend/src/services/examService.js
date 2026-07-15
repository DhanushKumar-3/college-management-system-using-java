import axiosInstance from "../api/axiosConfig";

const BASE = "/exams";

export const getAllExams = () => axiosInstance.get(BASE);
export const getExamById = (id) => axiosInstance.get(`${BASE}/${id}`);
export const createExam = (data) => axiosInstance.post(BASE, data);
export const updateExam = (id, data) => axiosInstance.put(`${BASE}/${id}`, data);
export const deleteExam = (id) => axiosInstance.delete(`${BASE}/${id}`);
export const getExamsByCourse = (courseId) => axiosInstance.get(`${BASE}/course/${courseId}`);
