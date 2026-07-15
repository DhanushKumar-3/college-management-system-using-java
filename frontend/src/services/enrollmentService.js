import axiosInstance from "../api/axiosConfig";

const BASE = "/enrollments";

export const enrollStudent = (data) => axiosInstance.post(BASE, data);
export const removeEnrollment = (id) => axiosInstance.delete(`${BASE}/${id}`);
export const getEnrollmentsByStudent = (studentId) =>
  axiosInstance.get(`${BASE}/student/${studentId}`);
export const getEnrollmentsByCourse = (courseId) =>
  axiosInstance.get(`${BASE}/course/${courseId}`);
