import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function TopNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand navbar-light bg-white border-bottom px-4 py-2">
      <span className="navbar-brand mb-0 h5">College Management System</span>
      <div className="ms-auto d-flex align-items-center">
        <span className="me-3">
          <i className="fa-solid fa-user-circle me-1" />
          {user?.username} <span className="badge bg-secondary">{user?.role}</span>
        </span>
        <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
          <i className="fa-solid fa-right-from-bracket me-1" /> Logout
        </button>
      </div>
    </nav>
  );
}
