import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import { getAllStudents } from "../services/studentService";
import {
  createFee,
  getFeesByStudent,
  getPendingDues,
  recordPayment,
  getPaymentHistory,
} from "../services/feeService";

export default function Fees() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState("");
  const [fees, setFees] = useState([]);
  const [payments, setPayments] = useState([]);
  const [pendingDues, setPendingDues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [feeForm, setFeeForm] = useState({ semester: "", totalAmount: "", dueDate: "" });
  const [paymentForm, setPaymentForm] = useState({ feeId: "", amountPaid: "", mode: "Cash", transactionRef: "" });

  const loadBase = async () => {
    setLoading(true);
    try {
      const [studentsRes, duesRes] = await Promise.all([getAllStudents(), getPendingDues()]);
      setStudents(studentsRes.data);
      setPendingDues(duesRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBase();
  }, []);

  const loadStudentFeeData = async (studentId) => {
    if (!studentId) {
      setFees([]);
      setPayments([]);
      return;
    }
    try {
      const [feesRes, paymentsRes] = await Promise.all([
        getFeesByStudent(studentId),
        getPaymentHistory(studentId),
      ]);
      setFees(feesRes.data);
      setPayments(paymentsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load fee details");
    }
  };

  useEffect(() => {
    loadStudentFeeData(selectedStudent);
  }, [selectedStudent]);

  const handleCreateFee = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await createFee({ studentId: selectedStudent, ...feeForm });
      setSuccess("Fee record created");
      setFeeForm({ semester: "", totalAmount: "", dueDate: "" });
      loadStudentFeeData(selectedStudent);
      loadBase();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create fee record");
    }
  };

  const handleRecordPayment = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await recordPayment(paymentForm);
      setSuccess("Payment recorded");
      setPaymentForm({ feeId: "", amountPaid: "", mode: "Cash", transactionRef: "" });
      loadStudentFeeData(selectedStudent);
      loadBase();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to record payment");
    }
  };

  return (
    <Layout>
      <h4 className="mb-3">Fee Management</h4>
      <ErrorMessage message={error} />
      <SuccessMessage message={success} />

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <div className="card mb-4">
            <div className="card-body">
              <label className="form-label">Select Student</label>
              <select className="form-select" value={selectedStudent} onChange={(e) => setSelectedStudent(e.target.value)}>
                <option value="">Select student</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>{s.rollNumber} - {s.name}</option>
                ))}
              </select>
            </div>
          </div>

          {selectedStudent && (
            <>
              <div className="row">
                <div className="col-md-6 mb-4">
                  <div className="card h-100">
                    <div className="card-header">Record Fee</div>
                    <div className="card-body">
                      <form onSubmit={handleCreateFee}>
                        <div className="mb-3">
                          <label className="form-label">Semester</label>
                          <input type="number" className="form-control" value={feeForm.semester} onChange={(e) => setFeeForm({ ...feeForm, semester: e.target.value })} required />
                        </div>
                        <div className="mb-3">
                          <label className="form-label">Total Amount</label>
                          <input type="number" step="0.01" className="form-control" value={feeForm.totalAmount} onChange={(e) => setFeeForm({ ...feeForm, totalAmount: e.target.value })} required />
                        </div>
                        <div className="mb-3">
                          <label className="form-label">Due Date</label>
                          <input type="date" className="form-control" value={feeForm.dueDate} onChange={(e) => setFeeForm({ ...feeForm, dueDate: e.target.value })} />
                        </div>
                        <button type="submit" className="btn btn-primary">Add Fee Record</button>
                      </form>
                    </div>
                  </div>
                </div>

                <div className="col-md-6 mb-4">
                  <div className="card h-100">
                    <div className="card-header">Record Payment</div>
                    <div className="card-body">
                      <form onSubmit={handleRecordPayment}>
                        <div className="mb-3">
                          <label className="form-label">Fee Record</label>
                          <select className="form-select" value={paymentForm.feeId} onChange={(e) => setPaymentForm({ ...paymentForm, feeId: e.target.value })} required>
                            <option value="">Select fee record</option>
                            {fees.map((f) => (
                              <option key={f.id} value={f.id}>
                                Sem {f.semester} — Due: {f.balanceDue} ({f.status})
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="mb-3">
                          <label className="form-label">Amount Paid</label>
                          <input type="number" step="0.01" className="form-control" value={paymentForm.amountPaid} onChange={(e) => setPaymentForm({ ...paymentForm, amountPaid: e.target.value })} required />
                        </div>
                        <div className="mb-3">
                          <label className="form-label">Payment Mode</label>
                          <select className="form-select" value={paymentForm.mode} onChange={(e) => setPaymentForm({ ...paymentForm, mode: e.target.value })}>
                            <option>Cash</option>
                            <option>Card</option>
                            <option>UPI</option>
                            <option>Bank Transfer</option>
                          </select>
                        </div>
                        <div className="mb-3">
                          <label className="form-label">Transaction Reference</label>
                          <input className="form-control" value={paymentForm.transactionRef} onChange={(e) => setPaymentForm({ ...paymentForm, transactionRef: e.target.value })} />
                        </div>
                        <button type="submit" className="btn btn-success">Record Payment</button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card mb-4">
                <div className="card-header">Fee Records</div>
                <div className="table-responsive">
                  <table className="table mb-0">
                    <thead className="table-light">
                      <tr><th>Semester</th><th>Total</th><th>Paid</th><th>Balance</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                      {fees.map((f) => (
                        <tr key={f.id}>
                          <td>{f.semester}</td>
                          <td>{f.totalAmount}</td>
                          <td>{f.amountPaid}</td>
                          <td>{f.balanceDue}</td>
                          <td><span className="badge bg-secondary">{f.status}</span></td>
                        </tr>
                      ))}
                      {fees.length === 0 && (
                        <tr><td colSpan="5" className="text-center text-muted py-3">No fee records</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="card">
                <div className="card-header">Payment History</div>
                <div className="table-responsive">
                  <table className="table mb-0">
                    <thead className="table-light">
                      <tr><th>Date</th><th>Amount</th><th>Mode</th><th>Reference</th></tr>
                    </thead>
                    <tbody>
                      {payments.map((p) => (
                        <tr key={p.id}>
                          <td>{new Date(p.paymentDate).toLocaleString()}</td>
                          <td>{p.amountPaid}</td>
                          <td>{p.mode || "-"}</td>
                          <td>{p.transactionRef || "-"}</td>
                        </tr>
                      ))}
                      {payments.length === 0 && (
                        <tr><td colSpan="4" className="text-center text-muted py-3">No payments yet</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          <div className="card mt-4">
            <div className="card-header">Pending Dues (All Students)</div>
            <div className="table-responsive">
              <table className="table mb-0">
                <thead className="table-light">
                  <tr><th>Student</th><th>Semester</th><th>Balance Due</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {pendingDues.map((f) => (
                    <tr key={f.id}>
                      <td>{f.studentName}</td>
                      <td>{f.semester}</td>
                      <td>{f.balanceDue}</td>
                      <td><span className="badge bg-warning text-dark">{f.status}</span></td>
                    </tr>
                  ))}
                  {pendingDues.length === 0 && (
                    <tr><td colSpan="4" className="text-center text-muted py-3">No pending dues</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </Layout>
  );
}
