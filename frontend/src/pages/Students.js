import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import ConfirmModal from "../components/ConfirmModal";
import { getAllDepartments } from "../services/departmentService";
import {
  getAllStudents,
  createStudent,
  updateStudent,
  deleteStudent,
  searchStudents,
} from "../services/studentService";

const emptyForm = {
  username: "",
  password: "",
  email: "",
  rollNumber: "",
  name: "",
  dateOfBirth: "",
  gender: "",
  address: "",
  phone: "",
  departmentId: "",
  admissionYear: "",
  currentSemester: "",
};

export default function Students() {
  const [students, setStudents] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [filters, setFilters] = useState({ name: "", departmentId: "", semester: "" });

  const loadData = async () => {
    setLoading(true);
    try {
      const [studentsRes, deptRes] = await Promise.all([getAllStudents(), getAllDepartments()]);
      setStudents(studentsRes.data);
      setDepartments(deptRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const res = await searchStudents({
        name: filters.name || undefined,
        departmentId: filters.departmentId || undefined,
        semester: filters.semester || undefined,
      });
      setStudents(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Search failed");
    } finally {
      setLoading(false);
    }
  };

  const openCreate = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowModal(true);
  };

  const openEdit = (s) => {
    setForm({
      username: s.username,
      password: "",
      email: s.email,
      rollNumber: s.rollNumber,
      name: s.name,
      dateOfBirth: s.dateOfBirth || "",
      gender: s.gender || "",
      address: s.address || "",
      phone: s.phone || "",
      departmentId: s.departmentId,
      admissionYear: s.admissionYear || "",
      currentSemester: s.currentSemester || "",
    });
    setEditingId(s.id);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (editingId) {
        await updateStudent(editingId, form);
        setSuccess("Student updated successfully");
      } else {
        await createStudent(form);
        setSuccess("Student added successfully");
      }
      setShowModal(false);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save student");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteStudent(deleteTarget.id);
      setSuccess("Student deleted successfully");
      setDeleteTarget(null);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete student");
      setDeleteTarget(null);
    }
  };

  return (
    <Layout>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Student Management</h4>
        <button className="btn btn-primary" onClick={openCreate}>
          <i className="fa-solid fa-plus me-1" /> Add Student
        </button>
      </div>

      <ErrorMessage message={error} />
      <SuccessMessage message={success} />

      <div className="card mb-3">
        <div className="card-body row g-2">
          <div className="col-md-4">
            <input
              className="form-control"
              placeholder="Search by name"
              value={filters.name}
              onChange={(e) => setFilters({ ...filters, name: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <select
              className="form-select"
              value={filters.departmentId}
              onChange={(e) => setFilters({ ...filters, departmentId: e.target.value })}
            >
              <option value="">All Departments</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>
          <div className="col-md-2">
            <input
              type="number"
              className="form-control"
              placeholder="Semester"
              value={filters.semester}
              onChange={(e) => setFilters({ ...filters, semester: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <button className="btn btn-outline-primary w-100" onClick={handleSearch}>
              <i className="fa-solid fa-magnifying-glass me-1" /> Search
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="card">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th>Roll No</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id}>
                    <td>{s.rollNumber}</td>
                    <td>{s.name}</td>
                    <td>{s.departmentName}</td>
                    <td>{s.currentSemester || "-"}</td>
                    <td>{s.phone || "-"}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => openEdit(s)}>
                        <i className="fa-solid fa-pen" />
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => setDeleteTarget(s)}>
                        <i className="fa-solid fa-trash" />
                      </button>
                    </td>
                  </tr>
                ))}
                {students.length === 0 && (
                  <tr>
                    <td colSpan="6" className="text-center text-muted py-4">No students found</td>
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
                  <h5 className="modal-title">{editingId ? "Edit" : "Add"} Student</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)} />
                </div>
                <div className="modal-body row g-3">
                  {!editingId && (
                    <>
                      <div className="col-md-6">
                        <label className="form-label">Username</label>
                        <input
                          className="form-control"
                          value={form.username}
                          onChange={(e) => setForm({ ...form, username: e.target.value })}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Password</label>
                        <input
                          type="password"
                          className="form-control"
                          value={form.password}
                          onChange={(e) => setForm({ ...form, password: e.target.value })}
                          required
                        />
                      </div>
                    </>
                  )}
                  <div className="col-md-6">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Roll Number</label>
                    <input
                      className="form-control"
                      value={form.rollNumber}
                      onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
                      required
                      disabled={!!editingId}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Full Name</label>
                    <input
                      className="form-control"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Date of Birth</label>
                    <input
                      type="date"
                      className="form-control"
                      value={form.dateOfBirth}
                      onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Gender</label>
                    <select
                      className="form-select"
                      value={form.gender}
                      onChange={(e) => setForm({ ...form, gender: e.target.value })}
                    >
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Phone</label>
                    <input
                      className="form-control"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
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
                    <label className="form-label">Address</label>
                    <input
                      className="form-control"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                    />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label">Admission Year</label>
                    <input
                      type="number"
                      className="form-control"
                      value={form.admissionYear}
                      onChange={(e) => setForm({ ...form, admissionYear: e.target.value })}
                    />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label">Current Semester</label>
                    <input
                      type="number"
                      className="form-control"
                      value={form.currentSemester}
                      onChange={(e) => setForm({ ...form, currentSemester: e.target.value })}
                    />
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
        title="Delete Student"
        body={`Are you sure you want to delete "${deleteTarget?.name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </Layout>
  );
}
