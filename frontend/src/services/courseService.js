import axiosInstance from "../api/axiosConfig";

const BASE = "/courses";

export const getAllCourses = () => axiosInstance.get(BASE);
export const getCourseById = (id) => axiosInstance.get(`${BASE}/${id}`);
export const createCourse = (data) => axiosInstance.post(BASE, data);
export const updateCourse = (id, data) => axiosInstance.put(`${BASE}/${id}`, data);
export const deleteCourse = (id) => axiosInstance.delete(`${BASE}/${id}`);
export const assignFacultyToCourse = (courseId, facultyId) =>
  axiosInstance.patch(`${BASE}/${courseId}/assign-faculty/${facultyId}`);
