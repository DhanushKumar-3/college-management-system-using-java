import  { useEffect, useState } from "react";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import { getAllCourses } from "../services/courseService";
import { getEnrollmentsByCourse } from "../services/enrollmentService";
import {
  getAllExams,
  createExam,
} from "../services/examService";
import { enterMarks, getMarksByExam, getSemesterResult } from "../services/markService";

const emptyExamForm = { name: "", courseId: "", examDate: "", maxMarks: "", semester: "" };

export default function Examination() {
  const [exams, setExams] = useState([]);
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(emptyExamForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);

  const [selectedExam, setSelectedExam] = useState("");
  const [roster, setRoster] = useState([]);
  const [marksMap, setMarksMap] = useState({});

  const [resultStudentId, setResultStudentId] = useState("");
  const [resultSemester, setResultSemester] = useState("");
  const [result, setResult] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [examRes, courseRes] = await Promise.all([getAllExams(), getAllCourses()]);
      setExams(examRes.data);
      setCourses(courseRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load exams");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateExam = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await createExam(form);
      setSuccess("Exam created successfully");
      setForm(emptyExamForm);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create exam");
    }
  };

  const loadRosterForExam = async (examId) => {
    setSelectedExam(examId);
    if (!examId) return;
    const exam = exams.find((ex) => String(ex.id) === String(examId));
    if (!exam) return;
    try {
      const [rosterRes, marksRes] = await Promise.all([
        getEnrollmentsByCourse(exam.courseId),
        getMarksByExam(examId),
      ]);
      setRoster(rosterRes.data);
      const initialMarks = {};
      rosterRes.data.forEach((r) => {
        const existing = marksRes.data.find((m) => m.studentId === r.studentId);
        initialMarks[r.studentId] = existing ? existing.marksObtained : "";
      });
      setMarksMap(initialMarks);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load roster/marks");
    }
  };

  const handleMarkChange = (studentId, value) => {
    setMarksMap((prev) => ({ ...prev, [studentId]: value }));
  };

  const handleSaveMarks = async () => {
    setError("");
    try {
      const entries = Object.entries(marksMap).filter(([, v]) => v !== "");
      await Promise.all(
        entries.map(([studentId, marksObtained]) =>
          enterMarks({ examId: selectedExam, studentId: Number(studentId), marksObtained: Number(marksObtained) })
        )
      );
      setSuccess("Marks saved successfully");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save marks");
    }
  };

  const handleViewResult = async () => {
    setError("");
    try {
      const res = await getSemesterResult(resultStudentId, resultSemester || undefined);
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load semester result");
    }
  };

  return (
    <Layout>
      <h4 className="mb-3">Examination Management</h4>
      <ErrorMessage message={error} />
      <SuccessMessage message={success} />

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <div className="card mb-4">
            <div className="card-header">Create Examination</div>
            <div className="card-body">
              <form className="row g-3" onSubmit={handleCreateExam}>
                <div className="col-md-3">
                  <label className="form-label">Exam Name</label>
                  <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Course</label>
                  <select className="form-select" value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })} required>
                    <option value="">Select course</option>
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>{c.code} - {c.name}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-2">
                  <label className="form-label">Exam Date</label>
                  <input type="date" className="form-control" value={form.examDate} onChange={(e) => setForm({ ...form, examDate: e.target.value })} required />
                </div>
                <div className="col-md-2">
                  <label className="form-label">Max Marks</label>
                  <input type="number" className="form-control" value={form.maxMarks} onChange={(e) => setForm({ ...form, maxMarks: e.target.value })} required />
                </div>
                <div className="col-md-2">
                  <label className="form-label">Semester</label>
                  <input type="number" className="form-control" value={form.semester} onChange={(e) => setForm({ ...form, semester: e.target.value })} />
                </div>
                <div className="col-12">
                  <button type="submit" className="btn btn-primary">Create Exam</button>
                </div>
              </form>
            </div>
          </div>

          <div className="card mb-4">
            <div className="card-header">Enter Marks</div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">Select Exam</label>
                <select className="form-select" value={selectedExam} onChange={(e) => loadRosterForExam(e.target.value)}>
                  <option value="">Select exam</option>
                  {exams.map((ex) => (
                    <option key={ex.id} value={ex.id}>{ex.name} - {ex.courseName} (Max: {ex.maxMarks})</option>
                  ))}
                </select>
              </div>
              {roster.length > 0 && (
                <>
                  <table className="table">
                    <thead className="table-light">
                      <tr>
                        <th>Student</th>
                        <th>Marks Obtained</th>
                      </tr>
                    </thead>
                    <tbody>
                      {roster.map((r) => (
                        <tr key={r.studentId}>
                          <td>{r.studentName}</td>
                          <td>
                            <input
                              type="number"
                              className="form-control"
                              style={{ maxWidth: "150px" }}
                              value={marksMap[r.studentId] ?? ""}
                              onChange={(e) => handleMarkChange(r.studentId, e.target.value)}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <button className="btn btn-success" onClick={handleSaveMarks}>Save Marks</button>
                </>
              )}
            </div>
          </div>

          <div className="card">
            <div className="card-header">Semester Result</div>
            <div className="card-body">
              <div className="row g-3 align-items-end mb-3">
                <div className="col-md-4">
                  <label className="form-label">Student ID</label>
                  <input type="number" className="form-control" value={resultStudentId} onChange={(e) => setResultStudentId(e.target.value)} />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Semester (optional)</label>
                  <input type="number" className="form-control" value={resultSemester} onChange={(e) => setResultSemester(e.target.value)} />
                </div>
                <div className="col-md-4">
                  <button className="btn btn-primary w-100" onClick={handleViewResult}>View Result</button>
                </div>
              </div>

              {result && (
                <div>
                  <h5>{result.studentName} — Semester {result.semester ?? "All"}</h5>
                  <table className="table">
                    <thead className="table-light">
                      <tr>
                        <th>Exam</th>
                        <th>Marks</th>
                        <th>Max</th>
                        <th>Grade</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.marks.map((m) => (
                        <tr key={m.id}>
                          <td>{m.examName}</td>
                          <td>{m.marksObtained}</td>
                          <td>{m.maxMarks}</td>
                          <td><span className="badge bg-primary">{m.grade}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="fw-bold">
                    Total: {result.totalObtained} / {result.totalMax} — {result.percentage}%
                  </p>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </Layout>
  );
}
