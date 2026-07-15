import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { getDashboardSummary } from "../services/dashboardService";
import { useAuth } from "../context/AuthContext";

const StatCard = ({ icon, label, value, color }) => (
  <div className="col-md-3 col-sm-6 mb-3">
    <div className="stat-card" style={{ backgroundColor: color }}>
      <i className={`fa-solid ${icon} fa-2x mb-2`} />
      <h3>{value}</h3>
      <div>{label}</div>
    </div>
  </div>
);

export default function Dashboard() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await getDashboardSummary();
        setSummary(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load dashboard summary");
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  return (
    <Layout>
      <h3 className="mb-4">Welcome, {user?.username} ({user?.role})</h3>
      <ErrorMessage message={error} />
      {loading ? (
        <LoadingSpinner text="Loading dashboard..." />
      ) : (
        summary && (
          <div className="row">
            <StatCard icon="fa-user-graduate" label="Total Students" value={summary.totalStudents} color="#3b82f6" />
            <StatCard icon="fa-chalkboard-user" label="Total Faculty" value={summary.totalFaculty} color="#10b981" />
            <StatCard icon="fa-building" label="Departments" value={summary.totalDepartments} color="#f59e0b" />
            <StatCard icon="fa-book" label="Courses" value={summary.totalCourses} color="#8b5cf6" />
            <StatCard
              icon="fa-clipboard-check"
              label="Overall Attendance %"
              value={`${summary.overallAttendancePercentage}%`}
              color="#06b6d4"
            />
            <StatCard
              icon="fa-money-bill-wave"
              label="Fees Collected"
              value={`₹${summary.totalFeesCollected}`}
              color="#22c55e"
            />
            <StatCard
              icon="fa-money-bill-transfer"
              label="Fees Pending"
              value={`₹${summary.totalFeesPending}`}
              color="#ef4444"
            />
          </div>
        )
      )}
    </Layout>
  );
}
