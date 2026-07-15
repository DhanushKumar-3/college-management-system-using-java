import axiosInstance from "../api/axiosConfig";

const BASE = "/fees";

export const createFee = (data) => axiosInstance.post(BASE, data);
export const getFeesByStudent = (studentId) => axiosInstance.get(`${BASE}/student/${studentId}`);
export const getPendingDues = () => axiosInstance.get(`${BASE}/pending`);
export const recordPayment = (data) => axiosInstance.post(`${BASE}/payments`, data);
export const getPaymentHistory = (studentId) =>
  axiosInstance.get(`${BASE}/payments/student/${studentId}`);
