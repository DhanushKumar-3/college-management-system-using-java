import axiosInstance from "../api/axiosConfig";

const BASE = "/attendance";

export const markAttendance = (data) => axiosInstance.post(BASE, data);
export const markBulkAttendance = (data) => axiosInstance.post(`${BASE}/bulk`, data);
export const getAttendanceByStudent = (studentId) =>
  axiosInstance.get(`${BASE}/student/${studentId}`);
export const getAttendanceByStudentAndCourse = (studentId, courseId) =>
  axiosInstance.get(`${BASE}/student/${studentId}/course/${courseId}`);
export const getAttendancePercentage = (studentId, courseId) =>
  axiosInstance.get(`${BASE}/student/${studentId}/course/${courseId}/percentage`);
