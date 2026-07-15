import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import { getAllStudents } from "../services/studentService";
import { getAllCourses } from "../services/courseService";
import {
  enrollStudent,
  removeEnrollment,
  getEnrollmentsByStudent,
} from "../services/enrollmentService";

export default function Enrollment() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadBaseData = async () => {
    setLoading(true);
    try {
      const [studentsRes, coursesRes] = await Promise.all([getAllStudents(), getAllCourses()]);
      setStudents(studentsRes.data);
      setCourses(coursesRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBaseData();
  }, []);

  const loadEnrollments = async (studentId) => {
    if (!studentId) {
      setEnrollments([]);
      return;
    }
    try {
      const res = await getEnrollmentsByStudent(studentId);
      setEnrollments(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load enrollments");
    }
  };

  useEffect(() => {
    loadEnrollments(selectedStudent);
  }, [selectedStudent]);

  const handleEnroll = async (e) => {
    e.preventDefault();
    setError("");
    if (!selectedStudent || !selectedCourse) return;
    try {
      await enrollStudent({ studentId: selectedStudent, courseId: selectedCourse });
      setSuccess("Student enrolled successfully");
      loadEnrollments(selectedStudent);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to enroll student");
    }
  };

  const handleRemove = async (id) => {
    try {
      await removeEnrollment(id);
      setSuccess("Enrollment removed");
      loadEnrollments(selectedStudent);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to remove enrollment");
    }
  };

  return (
    <Layout>
      <h4 className="mb-3">Student Course Enrollment</h4>
      <ErrorMessage message={error} />
      <SuccessMessage message={success} />

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <div className="card mb-4">
            <div className="card-body">
              <form className="row g-3 align-items-end" onSubmit={handleEnroll}>
                <div className="col-md-5">
                  <label className="form-label">Student</label>
                  <select
                    className="form-select"
                    value={selectedStudent}
                    onChange={(e) => setSelectedStudent(e.target.value)}
                    required
                  >
                    <option value="">Select student</option>
                    {students.map((s) => (
                      <option key={s.id} value={s.id}>{s.rollNumber} - {s.name}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-5">
                  <label className="form-label">Course</label>
                  <select
                    className="form-select"
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    required
                  >
                    <option value="">Select course</option>
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>{c.code} - {c.name}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-2">
                  <button type="submit" className="btn btn-primary w-100">Enroll</button>
                </div>
              </form>
            </div>
          </div>

          {selectedStudent && (
            <div className="card">
              <div className="card-header">Enrolled Courses</div>
              <div className="table-responsive">
                <table className="table mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Course</th>
                      <th>Enrollment Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enrollments.map((e) => (
                      <tr key={e.id}>
                        <td>{e.courseName}</td>
                        <td>{e.enrollmentDate}</td>
                        <td><span className="badge bg-info">{e.status}</span></td>
                        <td>
                          <button className="btn btn-sm btn-outline-danger" onClick={() => handleRemove(e.id)}>
                            <i className="fa-solid fa-trash" /> Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                    {enrollments.length === 0 && (
                      <tr>
                        <td colSpan="4" className="text-center text-muted py-3">No enrollments yet</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </Layout>
  );
}
