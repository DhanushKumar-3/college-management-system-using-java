import  { useEffect, useState } from "react";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import { getAllCourses } from "../services/courseService";
import { getEnrollmentsByCourse } from "../services/enrollmentService";
import {
  markBulkAttendance,
  getAttendancePercentage,
} from "../services/attendanceService";
import { useAuth } from "../context/AuthContext";

export default function Attendance() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [roster, setRoster] = useState([]);
  const [statusMap, setStatusMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const isStudent = user?.role === "STUDENT";

  useEffect(() => {
    const loadCourses = async () => {
      setLoading(true);
      try {
        const res = await getAllCourses();
        setCourses(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load courses");
      } finally {
        setLoading(false);
      }
    };
    loadCourses();
  }, []);

  const loadRoster = async (courseId) => {
    if (!courseId) {
      setRoster([]);
      return;
    }
    try {
      const res = await getEnrollmentsByCourse(courseId);
      setRoster(res.data);
      const initialStatus = {};
      res.data.forEach((e) => {
        initialStatus[e.studentId] = "PRESENT";
      });
      setStatusMap(initialStatus);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load course roster");
    }
  };

  useEffect(() => {
    if (!isStudent) loadRoster(selectedCourse);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCourse, isStudent]);

  const toggleStatus = (studentId) => {
    setStatusMap((prev) => ({
      ...prev,
      [studentId]: prev[studentId] === "PRESENT" ? "ABSENT" : "PRESENT",
    }));
  };

  const handleSubmit = async () => {
    setError("");
    try {
      const entries = Object.entries(statusMap).map(([studentId, status]) => ({
        studentId: Number(studentId),
        status,
      }));
      await markBulkAttendance({ courseId: selectedCourse, attendanceDate: date, entries });
      setSuccess("Attendance marked successfully");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to mark attendance");
    }
  };

  // Simplified student view: percentage lookup by course
  const [studentId, setStudentId] = useState("");
  const [percentage, setPercentage] = useState(null);

  const checkPercentage = async () => {
    try {
      const res = await getAttendancePercentage(studentId, selectedCourse);
      setPercentage(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch attendance percentage");
    }
  };

  return (
    <Layout>
      <h4 className="mb-3">Attendance Management</h4>
      <ErrorMessage message={error} />
      <SuccessMessage message={success} />

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="card mb-4">
          <div className="card-body row g-3 align-items-end">
            <div className="col-md-5">
              <label className="form-label">Course</label>
              <select className="form-select" value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)}>
                <option value="">Select course</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>{c.code} - {c.name}</option>
                ))}
              </select>
            </div>
            {!isStudent && (
              <div className="col-md-3">
                <label className="form-label">Date</label>
                <input type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
            )}
            {isStudent && (
              <div className="col-md-4">
                <label className="form-label">Your Student ID</label>
                <input type="number" className="form-control" value={studentId} onChange={(e) => setStudentId(e.target.value)} />
              </div>
            )}
            <div className="col-md-3">
              {isStudent ? (
                <button className="btn btn-primary w-100" onClick={checkPercentage}>Check Attendance %</button>
              ) : (
                <button className="btn btn-primary w-100" onClick={handleSubmit} disabled={!selectedCourse}>
                  Save Attendance
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {isStudent && percentage && (
        <div className="card">
          <div className="card-body">
            <h5>{percentage.courseName}</h5>
            <p>Total Classes: {percentage.totalClasses}</p>
            <p>Present: {percentage.presentCount}</p>
            <h4 className={percentage.percentage < 75 ? "text-danger" : "text-success"}>
              {percentage.percentage}%
            </h4>
          </div>
        </div>
      )}

      {!isStudent && roster.length > 0 && (
        <div className="card">
          <div className="card-header">Mark Attendance - {date}</div>
          <div className="table-responsive">
            <table className="table mb-0">
              <thead className="table-light">
                <tr>
                  <th>Student</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {roster.map((r) => (
                  <tr key={r.studentId}>
                    <td>{r.studentName}</td>
                    <td>
                      <button
                        className={`btn btn-sm ${statusMap[r.studentId] === "PRESENT" ? "btn-success" : "btn-danger"}`}
                        onClick={() => toggleStatus(r.studentId)}
                      >
                        {statusMap[r.studentId]}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Layout>
  );
}
