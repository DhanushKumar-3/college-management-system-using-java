import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import ConfirmModal from "../components/ConfirmModal";
import { getAllDepartments } from "../services/departmentService";
import { getAllFaculty } from "../services/facultyService";
import {
  getAllCourses,
  createCourse,
  updateCourse,
  deleteCourse,
} from "../services/courseService";

const emptyForm = { name: "", code: "", credits: "", semester: "", departmentId: "", facultyId: "" };

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [facultyList, setFacultyList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [courseRes, deptRes, facRes] = await Promise.all([
        getAllCourses(),
        getAllDepartments(),
        getAllFaculty(),
      ]);
      setCourses(courseRes.data);
      setDepartments(deptRes.data);
      setFacultyList(facRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreate = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowModal(true);
  };

  const openEdit = (c) => {
    setForm({
      name: c.name,
      code: c.code,
      credits: c.credits,
      semester: c.semester || "",
      departmentId: c.departmentId,
      facultyId: c.facultyId || "",
    });
    setEditingId(c.id);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const payload = { ...form, facultyId: form.facultyId || null };
    try {
      if (editingId) {
        await updateCourse(editingId, payload);
        setSuccess("Course updated successfully");
      } else {
        await createCourse(payload);
        setSuccess("Course created successfully");
      }
      setShowModal(false);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save course");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteCourse(deleteTarget.id);
      setSuccess("Course deleted successfully");
      setDeleteTarget(null);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete course");
      setDeleteTarget(null);
    }
  };

  return (
    <Layout>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Course Management</h4>
        <button className="btn btn-primary" onClick={openCreate}>
          <i className="fa-solid fa-plus me-1" /> Add Course
        </button>
      </div>

      <ErrorMessage message={error} />
      <SuccessMessage message={success} />

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="card">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th>Code</th>
                  <th>Name</th>
                  <th>Credits</th>
                  <th>Semester</th>
                  <th>Department</th>
                  <th>Faculty</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.id}>
                    <td>{c.code}</td>
                    <td>{c.name}</td>
                    <td>{c.credits}</td>
                    <td>{c.semester || "-"}</td>
                    <td>{c.departmentName}</td>
                    <td>{c.facultyName || "Unassigned"}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => openEdit(c)}>
                        <i className="fa-solid fa-pen" />
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => setDeleteTarget(c)}>
                        <i className="fa-solid fa-trash" />
                      </button>
                    </td>
                  </tr>
                ))}
                {courses.length === 0 && (
                  <tr>
                    <td colSpan="7" className="text-center text-muted py-4">No courses found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showModal && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">{editingId ? "Edit" : "Add"} Course</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)} />
                </div>
                <div className="modal-body row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Course Name</label>
                    <input
                      className="form-control"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Course Code</label>
                    <input
                      className="form-control"
                      value={form.code}
                      onChange={(e) => setForm({ ...form, code: e.target.value })}
                      required
                      disabled={!!editingId}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Credits</label>
                    <input
                      type="number"
                      className="form-control"
                      value={form.credits}
                      onChange={(e) => setForm({ ...form, credits: e.target.value })}
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Semester</label>
                    <input
                      type="number"
                      className="form-control"
                      value={form.semester}
                      onChange={(e) => setForm({ ...form, semester: e.target.value })}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Department</label>
                    <select
                      className="form-select"
                      value={form.departmentId}
                      onChange={(e) => setForm({ ...form, departmentId: e.target.value })}
                      required
                    >
                      <option value="">Select</option>
                      {departments.map((d) => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Assign Faculty</label>
                    <select
                      className="form-select"
                      value={form.facultyId}
                      onChange={(e) => setForm({ ...form, facultyId: e.target.value })}
                    >
                      <option value="">Unassigned</option>
                      {facultyList.map((f) => (
                        <option key={f.id} value={f.id}>{f.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">Save</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        show={!!deleteTarget}
        title="Delete Course"
        body={`Are you sure you want to delete "${deleteTarget?.name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </Layout>
  );
}
