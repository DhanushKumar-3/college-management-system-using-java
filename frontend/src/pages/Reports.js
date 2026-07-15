import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { getAllStudents } from "../services/studentService";
import { getAllDepartments } from "../services/departmentService";
import { getAllCourses } from "../services/courseService";
import { getDashboardSummary } from "../services/dashboardService";

export default function Reports() {
  const [students, setStudents] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadAll = async () => {
      setLoading(true);
      try {
        const [studentsRes, deptRes, coursesRes, summaryRes] = await Promise.all([
          getAllStudents(),
          getAllDepartments(),
          getAllCourses(),
          getDashboardSummary(),
        ]);
        setStudents(studentsRes.data);
        setDepartments(deptRes.data);
        setCourses(coursesRes.data);
        setSummary(summaryRes.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load report data");
      } finally {
        setLoading(false);
      }
    };
    loadAll();
  }, []);

  const studentsPerDepartment = departments.map((d) => ({
    department: d.name,
    count: students.filter((s) => s.departmentId === d.id).length,
  }));

  const coursesPerDepartment = departments.map((d) => ({
    department: d.name,
    count: courses.filter((c) => c.departmentId === d.id).length,
  }));

  return (
    <Layout>
      <h4 className="mb-3">Reports</h4>
      <ErrorMessage message={error} />

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="row">
          <div className="col-md-6 mb-4">
            <div className="card">
              <div className="card-header">Students per Department</div>
              <div className="table-responsive">
                <table className="table mb-0">
                  <thead className="table-light"><tr><th>Department</th><th>Students</th></tr></thead>
                  <tbody>
                    {studentsPerDepartment.map((row) => (
                      <tr key={row.department}><td>{row.department}</td><td>{row.count}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <div className="card">
              <div className="card-header">Courses per Department</div>
              <div className="table-responsive">
                <table className="table mb-0">
                  <thead className="table-light"><tr><th>Department</th><th>Courses</th></tr></thead>
                  <tbody>
                    {coursesPerDepartment.map((row) => (
                      <tr key={row.department}><td>{row.department}</td><td>{row.count}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {summary && (
            <div className="col-12">
              <div className="card">
                <div className="card-header">Overall Summary</div>
                <div className="card-body row">
                  <div className="col-md-3"><strong>Total Students:</strong> {summary.totalStudents}</div>
                  <div className="col-md-3"><strong>Total Faculty:</strong> {summary.totalFaculty}</div>
                  <div className="col-md-3"><strong>Departments:</strong> {summary.totalDepartments}</div>
                  <div className="col-md-3"><strong>Courses:</strong> {summary.totalCourses}</div>
                  <div className="col-md-4 mt-3"><strong>Overall Attendance:</strong> {summary.overallAttendancePercentage}%</div>
                  <div className="col-md-4 mt-3"><strong>Fees Collected:</strong> ₹{summary.totalFeesCollected}</div>
                  <div className="col-md-4 mt-3"><strong>Fees Pending:</strong> ₹{summary.totalFeesPending}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </Layout>
  );
}
