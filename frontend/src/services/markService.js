import axiosInstance from "../api/axiosConfig";

const BASE = "/marks";

export const enterMarks = (data) => axiosInstance.post(BASE, data);
export const getMarksByStudent = (studentId) => axiosInstance.get(`${BASE}/student/${studentId}`);
export const getMarksByExam = (examId) => axiosInstance.get(`${BASE}/exam/${examId}`);
export const getSemesterResult = (studentId, semester) =>
  axiosInstance.get(`${BASE}/student/${studentId}/semester-result`, { params: { semester } });
