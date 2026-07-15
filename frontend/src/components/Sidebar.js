import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const linksByRole = {
  ADMIN: [
    { to: "/dashboard", label: "Dashboard", icon: "fa-gauge" },
    { to: "/students", label: "Students", icon: "fa-user-graduate" },
    { to: "/faculty", label: "Faculty", icon: "fa-chalkboard-user" },
    { to: "/departments", label: "Departments", icon: "fa-building" },
    { to: "/courses", label: "Courses", icon: "fa-book" },
    { to: "/enrollment", label: "Enrollment", icon: "fa-user-plus" },
    { to: "/attendance", label: "Attendance", icon: "fa-clipboard-check" },
    { to: "/examination", label: "Examination", icon: "fa-file-pen" },
    { to: "/fees", label: "Fees", icon: "fa-money-bill" },
    { to: "/reports", label: "Reports", icon: "fa-chart-line" },
  ],
  FACULTY: [
    { to: "/dashboard", label: "Dashboard", icon: "fa-gauge" },
    { to: "/courses", label: "Courses", icon: "fa-book" },
    { to: "/attendance", label: "Attendance", icon: "fa-clipboard-check" },
    { to: "/examination", label: "Examination", icon: "fa-file-pen" },
    { to: "/reports", label: "Reports", icon: "fa-chart-line" },
  ],
  STUDENT: [
    { to: "/dashboard", label: "Dashboard", icon: "fa-gauge" },
    { to: "/courses", label: "Courses", icon: "fa-book" },
    { to: "/attendance", label: "Attendance", icon: "fa-clipboard-check" },
    { to: "/examination", label: "Examination", icon: "fa-file-pen" },
    { to: "/fees", label: "Fees", icon: "fa-money-bill" },
  ],
};

export default function Sidebar() {
  const { user } = useAuth();
  const links = linksByRole[user?.role] || [];

  return (
    <div className="sidebar p-3">
      <h5 className="text-white mb-4">
        <i className="fa-solid fa-graduation-cap me-2" />
        CMS
      </h5>
      <nav className="nav flex-column">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <i className={`fa-solid ${link.icon} me-2`} />
            {link.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
