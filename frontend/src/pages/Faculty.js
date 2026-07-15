import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import ConfirmModal from "../components/ConfirmModal";
import { getAllDepartments } from "../services/departmentService";
import {
  getAllFaculty,
  createFaculty,
  updateFaculty,
  deleteFaculty,
} from "../services/facultyService";

const emptyForm = {
  username: "",
  password: "",
  email: "",
  name: "",
  designation: "",
  departmentId: "",
  phone: "",
  joiningDate: "",
};

export default function Faculty() {
  const [facultyList, setFacultyList] = useState([]);
  const [departments, setDepartments] = useState([]);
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
      const [facRes, deptRes] = await Promise.all([getAllFaculty(), getAllDepartments()]);
      setFacultyList(facRes.data);
      setDepartments(deptRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load faculty");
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

  const openEdit = (f) => {
    setForm({
      username: f.username,
      password: "",
      email: f.email,
      name: f.name,
      designation: f.designation || "",
      departmentId: f.departmentId,
      phone: f.phone || "",
      joiningDate: f.joiningDate || "",
    });
    setEditingId(f.id);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (editingId) {
        await updateFaculty(editingId, form);
        setSuccess("Faculty updated successfully");
      } else {
        await createFaculty(form);
        setSuccess("Faculty added successfully");
      }
      setShowModal(false);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save faculty");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteFaculty(deleteTarget.id);
      setSuccess("Faculty deleted successfully");
      setDeleteTarget(null);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete faculty");
      setDeleteTarget(null);
    }
  };

  return (
    <Layout>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Faculty Management</h4>
        <button className="btn btn-primary" onClick={openCreate}>
          <i className="fa-solid fa-plus me-1" /> Add Faculty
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
                  <th>Name</th>
                  <th>Designation</th>
                  <th>Department</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {facultyList.map((f) => (
                  <tr key={f.id}>
                    <td>{f.name}</td>
                    <td>{f.designation || "-"}</td>
                    <td>{f.departmentName}</td>
                    <td>{f.phone || "-"}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => openEdit(f)}>
                        <i className="fa-solid fa-pen" />
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => setDeleteTarget(f)}>
                        <i className="fa-solid fa-trash" />
                      </button>
                    </td>
                  </tr>
                ))}
                {facultyList.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center text-muted py-4">No faculty found</td>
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
                  <h5 className="modal-title">{editingId ? "Edit" : "Add"} Faculty</h5>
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
                    <label className="form-label">Full Name</label>
                    <input
                      className="form-control"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Designation</label>
                    <input
                      className="form-control"
                      value={form.designation}
                      onChange={(e) => setForm({ ...form, designation: e.target.value })}
                      placeholder="Assistant Professor, HOD, etc."
                    />
                  </div>
                  <div className="col-md-6">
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
                    <label className="form-label">Phone</label>
                    <input
                      className="form-control"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Joining Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={form.joiningDate}
                      onChange={(e) => setForm({ ...form, joiningDate: e.target.value })}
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
        title="Delete Faculty"
        body={`Are you sure you want to delete "${deleteTarget?.name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </Layout>
  );
}
